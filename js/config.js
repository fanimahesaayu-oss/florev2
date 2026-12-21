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
      street: "Jl. Ir. Soekarno, Dusun III, Madegondo, Kec. Grogol",
      city: "Kabupaten Sukoharjo",
      region: "Jawa Tengah (Solo Raya)",
      postalCode: "57566",
      coordinates: "-7.6833, 110.9333",
      googleMapsUrl: "https://maps.google.com/?q=Jl.+Ir.+Soekarno,+Dusun+III,+Madegondo,+Kec.+Grogol,+Kabupaten+Sukoharjo,+Jawa+Tengah+57566"
    },
    operationalHours: "Senin - Minggu: 08.00 - 20.00 WIB",
    pickupInstructions: [
      "Datang ke FLORE Studio Sukoharjo (Jl. Ir. Soekarno, Dusun III, Madegondo, Kec. Grogol, Kabupaten Sukoharjo, Jawa Tengah 57566).",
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
      description: "Ambil langsung di FLORE Studio Sukoharjo (Jl. Ir. Soekarno, Dusun III, Madegondo, Kec. Grogol) tanpa biaya ongkos kirim.",
      cost: 0,
      estimatedTime: "Siap diambil sesuai jadwal yang dipilih"
    }
  ],

  // Pilihan Slot Waktu Pengiriman / Pengambilan (WIB, interval 2 jam, operasional 08.00 - 20.00 WIB)
  deliveryTimeSlots: [
    { id: "08-10", label: "08.00 - 10.00 WIB", startHour: 8, startMinute: 0, endHour: 10, endMinute: 0 },
    { id: "10-12", label: "10.00 - 12.00 WIB", startHour: 10, startMinute: 0, endHour: 12, endMinute: 0 },
    { id: "12-14", label: "12.00 - 14.00 WIB", startHour: 12, startMinute: 0, endHour: 14, endMinute: 0 },
    { id: "14-16", label: "14.00 - 16.00 WIB", startHour: 14, startMinute: 0, endHour: 16, endMinute: 0 },
    { id: "16-18", label: "16.00 - 18.00 WIB", startHour: 16, startMinute: 0, endHour: 18, endMinute: 0 },
    { id: "18-20", label: "18.00 - 20.00 WIB", startHour: 18, startMinute: 0, endHour: 20, endMinute: 0 }
  ],

  minPreparationHours: 3,

  // Opsi Metode Pembayaran (QRIS Penuh, DP 50%, & Pembayaran Langsung di Studio)
  paymentMethods: [
    {
      id: "qris-full",
      shippingScope: "all",
      name: "QRIS (Pembayaran Penuh)",
      badge: "Pembayaran Penuh 100%",
      description: "Admin akan mengirimkan kode QRIS resmi FLORE melalui WhatsApp. Pesanan dikonfirmasi dan diproses setelah bukti pembayaran diverifikasi admin."
    },
    {
      id: "dp-50",
      shippingScope: "all",
      name: "DP 50%",
      badge: "Uang Muka 50%",
      description: "Bayar DP sebesar 50% dari total pesanan sebagai tanda konfirmasi pesanan. Sisa 50% dilunasi sebelum pesanan diserahkan atau dikirim (kecuali ada kesepakatan lain), dengan konfirmasi via WhatsApp."
    },
    {
      id: "pay-studio",
      shippingScope: "pickup-only",
      shippingId: "pickup-flore",
      name: "Pembayaran Langsung di Studio",
      badge: "Khusus Ambil Sendiri",
      description: "Khusus pelanggan yang memilih Ambil Sendiri di Studio FLORE. Pembayaran dapat dilakukan langsung saat pengambilan sesuai persetujuan admin."
    }
  ],

  paymentTerms: [
    "Pesanan diproses setelah pembayaran penuh atau DP 50% diterima.",
    "DP menjadi tanda konfirmasi pesanan.",
    "Pelunasan dilakukan sebelum pesanan diserahkan atau dikirim, kecuali ada kesepakatan lain.",
    "Bukti pembayaran dikirimkan kepada admin melalui WhatsApp.",
    "Pesanan custom yang sudah mulai dikerjakan tidak dapat dibatalkan sepihak."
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
