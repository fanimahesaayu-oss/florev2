/**
 * FLORE - Florist & Home Decor
 * Configuration File
 * 
 * File konfigurasi utama untuk pengaturan toko, nomor WhatsApp,
 * tarif pengiriman estimasi, metode pembayaran, dan jam operasional.
 */

const FLORE_CONFIG = {
  // Identitas Toko
  store: {
    name: "FLORE",
    fullName: "FLORE - Fresh Flower Market & Home Decor",
    tagline: "A Little Bloom, A Lot of Beauty.",
    description: "Toko bunga modern artisanal yang menyediakan aneka bunga segar pilihan, buket kreasi artistik, tanaman dekoratif, vas estetik, dan perlengkapan perawatan bunga untuk wilayah Sukoharjo, Solo/Surakarta, dan sekitarnya.",
    address: {
      street: "Jl. Jenderal Sudirman No. 88, Gabusan, Jombor, Kec. Bendosari",
      city: "Kabupaten Sukoharjo",
      region: "Jawa Tengah (Solo Raya)",
      postalCode: "57512",
      coordinates: "-7.6833, 110.9333",
      googleMapsUrl: "https://maps.google.com/?q=Sukoharjo+Solo"
    },
    operationalHours: "Senin - Minggu: 08.00 - 20.00 WIB",
    pickupInstructions: [
      "Datang ke FLORE Studio Sukoharjo (Jl. Jenderal Sudirman No. 88, Gabusan, Jombor, Kec. Bendosari, Kab. Sukoharjo).",
      "Tunjukkan Nomor Pesanan dan nama pemesan kepada staf florist di meja kasir.",
      "Pengambilan dapat dilakukan sesuai tanggal & slot jam yang dipilih setelah menerima konfirmasi siap dari admin WhatsApp."
    ],
    email: "halo@floreflorist.com",
    instagram: "@flore.florist",
    tiktok: "@flore.florist"
  },

  // Konfigurasi WhatsApp Admin
  // Format nomor internasional tanpa simbol '+' atau spasi (contoh: 6287733956596)
  whatsapp: {
    adminNumber: "6287733956596",
    defaultGreeting: "Halo FLORE, saya ingin bertanya tentang produk bunga segar.",
    consultationGreeting: "Halo FLORE, saya ingin konsultasi rangkaian buket kustom untuk acara spesial."
  },

  // Opsi Pengiriman (Dibatasi 2 Metode Resmi)
  shippingMethods: [
    {
      id: "courier-flore",
      name: "Kurir Khusus FLORE",
      description: "Pengiriman berpendingin khusus rangkaian bunga agar tetap segar prima untuk wilayah Sukoharjo, Solo, dan sekitarnya.",
      cost: 20000,
      estimatedTime: "Sesuai tanggal & slot jam pengantaran"
    },
    {
      id: "pickup-flore",
      name: "Ambil Sendiri di FLORE",
      description: "Ambil langsung di FLORE Studio Sukoharjo (Jl. Jend. Sudirman No. 88) tanpa biaya ongkos kirim.",
      cost: 0,
      estimatedTime: "Siap diambil sesuai jadwal yang dipilih"
    }
  ],

  // Pilihan Slot Waktu Pengiriman / Pengambilan
  deliveryTimeSlots: [
    "Pagi: 08.30 - 11.30 WIB",
    "Siang: 12.30 - 15.30 WIB",
    "Sore: 16.00 - 19.30 WIB",
    "Khusus: Midnight Surprise (23.30 - 00.30 WIB)"
  ],

  // Opsi Metode Pembayaran (Dibatasi 2 Metode Sesuai Pengiriman)
  paymentMethods: [
    {
      id: "cod-courier",
      shippingId: "courier-flore",
      name: "Bayar melalui Kurir (COD)",
      description: "Pembayaran dilakukan langsung kepada Kurir Khusus FLORE (tunai atau QRIS) saat bunga tiba di alamat tujuan."
    },
    {
      id: "pay-studio",
      shippingId: "pickup-flore",
      name: "Bayar Langsung di Studio FLORE",
      description: "Pembayaran dilakukan langsung di kasir FLORE Studio (tunai, debit, atau QRIS) saat mengambil pesanan Anda."
    }
  ],

  // Format Mata Uang Rupiah
  formatRupiah: function (amount) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(amount);
  }
};

// Ekspor ke window global untuk kemudahan akses di semua halaman
if (typeof window !== "undefined") {
  window.FLORE_CONFIG = FLORE_CONFIG;
}
