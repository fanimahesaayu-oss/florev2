/**
 * FLORE - Fresh Flower Market & Home Decor
 * WhatsApp Message Generator (whatsapp.js)
 * 
 * Mengonversi seluruh keranjang belanja, variasi produk terpilih,
 * komposisi multi-flower custom bouquet, data formulir pembeli,
 * metode pengiriman, metode pembayaran, dan catatan pesanan
 * menjadi pesan rapi dan terenkripsi URL untuk WhatsApp Click to Chat.
 */

const FLORE_WHATSAPP = {
  // Format teks pesan WhatsApp pesanan
  generateOrderMessage: function (orderData) {
    const {
      orderId,
      customer,
      items,
      shipping,
      deliverySchedule,
      paymentMethod,
      subtotal,
      shippingCost,
      total,
      notes
    } = orderData;

    let msg = `Halo FLORE, saya ingin memesan produk berikut:\n\n`;
    msg += `No. Pesanan: *#${orderId}*\n`;
    msg += `----------------------------------------\n`;
    msg += `*DETAIL PESANAN:*\n\n`;

    items.forEach((item, index) => {
      msg += `${index + 1}. *${item.name}*\n`;

      // Jika custom bouquet (multi-flower atau single-flower legacy)
      if (item.customData) {
        if (Array.isArray(item.customData.flowers) && item.customData.flowers.length > 0) {
          msg += `   - Komposisi Bunga (${item.customData.totalStems || 0} Tangkai):\n`;
          item.customData.flowers.forEach((flw, fIdx) => {
            msg += `     ${fIdx + 1}) ${flw.flowerName} | ${flw.gradeName} | Warna: ${flw.color} | ${flw.stems} tangkai (${FLORE_CONFIG.formatRupiah(flw.lineTotal)})\n`;
          });
        } else if (item.customData.flowerName) {
          msg += `   - Bunga: ${item.customData.flowerName} (${item.customData.stemCount} Tangkai)\n`;
          msg += `   - Warna Bunga: ${item.customData.flowerColor}\n`;
        }
        msg += `   - Kertas Wrapping: ${item.customData.wrappingType} (${item.customData.wrappingColor})\n`;
        msg += `   - Jenis Pita: ${item.customData.ribbonType}\n`;
        msg += `   - Kartu Ucapan: ${item.customData.greetingCard}\n`;
        if (item.customData.cardMessage && item.customData.cardMessage !== "-") {
          msg += `   - Isi Ucapan: "${item.customData.cardMessage}"\n`;
        }
      } 
      // Jika produk standar dengan variasi
      else if (item.selectedVariations && Object.keys(item.selectedVariations).length > 0) {
        Object.entries(item.selectedVariations).forEach(([label, value]) => {
          msg += `   - ${label}: ${value}\n`;
        });
      }

      msg += `   - Jumlah: ${item.quantity}\n`;
      msg += `   - Harga Satuan: ${FLORE_CONFIG.formatRupiah(item.unitPrice)}\n`;
      msg += `   - Subtotal: ${FLORE_CONFIG.formatRupiah(item.subtotal || item.unitPrice * item.quantity)}\n\n`;
    });

    msg += `----------------------------------------\n`;
    msg += `*DATA PEMBELI:*\n`;
    msg += `Nama: ${customer.fullName}\n`;
    msg += `WhatsApp: ${customer.phone}\n`;

    if (shipping.id === "pickup-flore") {
      msg += `Pengambilan: Ambil Sendiri di Studio FLORE\n`;
      msg += `Lokasi Studio: ${FLORE_CONFIG.store.address.street}, ${FLORE_CONFIG.store.address.city}, Jawa Tengah ${FLORE_CONFIG.store.address.postalCode}\n`;
    } else {
      msg += `Provinsi: ${customer.province || "Jawa Tengah"}\n`;
      msg += `Kabupaten/Kota: ${customer.city}\n`;
      msg += `Kecamatan: ${customer.district}\n`;
      msg += `Kelurahan/Desa: ${customer.village || "-"}\n`;
      msg += `Detail Alamat: ${customer.street || customer.address}${customer.houseNumber ? `, No. ${customer.houseNumber}` : ""}${customer.rtRw ? `, ${customer.rtRw}` : ""}${customer.hamlet ? `, Dusun/Lingk. ${customer.hamlet}` : ""}\n`;
      if (customer.landmark) {
        msg += `Patokan Lokasi: ${customer.landmark}\n`;
      }
    }

    msg += `\n*PENGIRIMAN & PEMBAYARAN:*\n`;
    msg += `Metode Pengiriman: ${shipping.name}\n`;
    if (deliverySchedule && deliverySchedule.date) {
      const scheduleLabel = shipping.id === "pickup-flore" ? "Jadwal Pengambilan" : "Jadwal Pengiriman";
      msg += `${scheduleLabel}: ${deliverySchedule.date} (${deliverySchedule.timeSlot || "Sesuai ketersediaan"})\n`;
    }
    msg += `Metode Pembayaran: ${paymentMethod ? paymentMethod.name : "-"}\n`;

    msg += `\n*RINGKASAN BIAYA:*\n`;
    msg += `Subtotal Produk: ${FLORE_CONFIG.formatRupiah(subtotal)}\n`;
    msg += `Biaya Pengiriman: ${shippingCost === 0 ? "GRATIS (Ambil Sendiri di FLORE)" : FLORE_CONFIG.formatRupiah(shippingCost)}\n`;
    msg += `*Total Pesanan: ${FLORE_CONFIG.formatRupiah(total)}*\n`;

    if (paymentMethod && paymentMethod.id === "dp-50") {
      const dpAmount = Math.round(total * 0.5);
      const remainingAmount = total - dpAmount;
      msg += `DP 50% (Dibayar Awal): *${FLORE_CONFIG.formatRupiah(dpAmount)}*\n`;
      msg += `Sisa Pembayaran (50%): *${FLORE_CONFIG.formatRupiah(remainingAmount)}* (dilunasi sebelum penyerahan/pengiriman)\n`;
    } else if (paymentMethod && paymentMethod.id === "qris-full") {
      msg += `Pembayaran Penuh via QRIS: *${FLORE_CONFIG.formatRupiah(total)}* (mohon kirimkan kode QRIS)\n`;
    } else if (paymentMethod && paymentMethod.id === "pay-studio") {
      msg += `Pembayaran Langsung di Studio saat pengambilan: *${FLORE_CONFIG.formatRupiah(total)}*\n`;
    }

    if (notes && notes.trim() !== "") {
      msg += `\nCatatan Khusus Pelanggan: ${notes}\n`;
    }

    if (paymentMethod && (paymentMethod.id === "qris-full" || paymentMethod.id === "dp-50")) {
      msg += `\nMohon konfirmasi ketersediaan pesanan dan kirimkan kode QRIS / instruksi pembayaran agar saya dapat mengirimkan bukti pembayaran. Terima kasih FLORE!`;
    } else {
      msg += `\nMohon konfirmasi ketersediaan produk dan jadwal pengambilan pesanan saya. Terima kasih FLORE!`;
    }

    return msg;
  },

  // Buat URL WhatsApp Click to Chat
  buildWhatsAppUrl: function (orderData) {
    const adminPhone = FLORE_CONFIG.whatsapp.adminNumber;
    const message = this.generateOrderMessage(orderData);
    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/${adminPhone}?text=${encodedMessage}`;
  }
};

// Global export
if (typeof window !== "undefined") {
  window.FLORE_WHATSAPP = FLORE_WHATSAPP;
}
