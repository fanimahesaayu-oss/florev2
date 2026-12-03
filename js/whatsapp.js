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
      msg += `Lokasi Studio: ${FLORE_CONFIG.store.address.street}, ${FLORE_CONFIG.store.address.city}\n`;
    } else {
      msg += `Alamat Lengkap: ${customer.address}\n`;
      msg += `Kelurahan/Desa: ${customer.village || '-'}\n`;
      msg += `Kecamatan: ${customer.district}\n`;
      msg += `Kota/Kabupaten: ${customer.city}\n`;
      if (customer.postalCode) {
        msg += `Kode Pos: ${customer.postalCode}\n`;
      }
      if (customer.landmark) {
        msg += `Patokan Lokasi: ${customer.landmark}\n`;
      }
    }

    msg += `\n*PENGIRIMAN & PEMBAYARAN:*\n`;
    msg += `Metode Pengiriman: ${shipping.name}\n`;
    if (deliverySchedule && deliverySchedule.date) {
      const scheduleLabel = shipping.id === "pickup-flore" ? "Jadwal Pengambilan" : "Jadwal Pengiriman";
      msg += `${scheduleLabel}: ${deliverySchedule.date} (Slot ${deliverySchedule.timeSlot || 'Fleksibel'})\n`;
    }
    msg += `Metode Pembayaran: ${paymentMethod ? paymentMethod.name : '-'}\n`;

    msg += `\n*RINGKASAN BIAYA:*\n`;
    msg += `Subtotal Produk: ${FLORE_CONFIG.formatRupiah(subtotal)}\n`;
    msg += `Biaya Pengiriman: ${shippingCost === 0 ? 'GRATIS (Ambil Sendiri di FLORE)' : FLORE_CONFIG.formatRupiah(shippingCost)}\n`;
    msg += `*Total Pembayaran: ${FLORE_CONFIG.formatRupiah(total)}*\n`;

    if (notes && notes.trim() !== '') {
      msg += `\nCatatan Khusus Pelanggan: ${notes}\n`;
    }

    msg += `\nMohon konfirmasi ketersediaan produk dan total pesanan saya. Terima kasih FLORE!`;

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
