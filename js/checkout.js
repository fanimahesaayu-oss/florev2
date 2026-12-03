/**
 * FLORE - Fresh Flower Market & Home Decor
 * Checkout Page Logic (checkout.js)
 * 
 * Menangani validasi data pelanggan, 2 pilihan pengiriman resmi
 * (Kurir Khusus FLORE & Ambil Sendiri di FLORE),
 * penyesuaian otomatis metode pembayaran (COD Kurir / Bayar di Studio FLORE),
 * slot waktu pengantaran, kalkulasi biaya total, dan halaman konfirmasi.
 */

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("checkout-form")) {
    initCheckoutPage();
  }

  if (document.getElementById("order-confirmation-container")) {
    initOrderConfirmationPage();
  }
});

// Helper format detail item (produk standar atau custom multi-flower)
function getCheckoutItemDetailsHtml(item) {
  if (item.customData) {
    if (Array.isArray(item.customData.flowers) && item.customData.flowers.length > 0) {
      const flwText = item.customData.flowers
        .map(f => `${f.flowerName} (${f.gradeName}, ${f.color}, ${f.stems} tgk)`)
        .join("; ");
      return `
        <div style="font-size: 0.76rem; color: var(--color-dusty-rose-dark); line-height: 1.4;">
          <strong>Komposisi:</strong> ${flwText}<br>
          <span>Wrap: ${item.customData.wrappingType} (${item.customData.wrappingColor}) • Pita: ${item.customData.ribbonType}</span>
        </div>
      `;
    }
    return `<div style="font-size: 0.78rem; color: var(--color-dusty-rose-dark);">Custom: ${item.customData.flowerName} (${item.customData.stemCount} tangkai, ${item.customData.flowerColor})</div>`;
  }
  if (item.selectedVariations) {
    const vars = Object.entries(item.selectedVariations).map(([k, v]) => `${k}: ${v}`).join(", ");
    if (vars) {
      return `<div style="font-size: 0.78rem; color: var(--color-charcoal-muted);">${vars}</div>`;
    }
  }
  return "";
}

// ==========================================
// 1. HALAMAN CHECKOUT (checkout.html)
// ==========================================
function initCheckoutPage() {
  const cart = FLORE_CART.getCart();

  if (!cart || cart.length === 0) {
    const mainContainer = document.querySelector(".checkout-main-content");
    if (mainContainer) {
      mainContainer.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon"><i class="ri-shopping-cart-line"></i></div>
          <h3>Keranjang Belanja Anda Kosong</h3>
          <p>Silakan pilih bunga atau buket favorit Anda terlebih dahulu sebelum melakukan checkout pesanan.</p>
          <a href="shop.html" class="btn btn-primary"><i class="ri-store-2-line"></i> Buka Katalog Bunga</a>
        </div>
      `;
    }
    return;
  }

  renderCheckoutOrderSummary(cart);

  // Set tanggal pengiriman minimal hari ini
  const dateInput = document.getElementById("delivery-date");
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.min = today;
    dateInput.value = today;
  }

  // Isi slot waktu pengantaran
  const timeSlotSelect = document.getElementById("delivery-timeslot");
  if (timeSlotSelect && FLORE_CONFIG.deliveryTimeSlots) {
    timeSlotSelect.innerHTML = "";
    FLORE_CONFIG.deliveryTimeSlots.forEach(slot => {
      const opt = document.createElement("option");
      opt.value = slot;
      opt.textContent = slot;
      timeSlotSelect.appendChild(opt);
    });
  }

  // Render 2 opsi pengiriman resmi
  renderShippingOptions();

  // Sinkronkan UI alamat, pickup studio, dan metode pembayaran dengan opsi pengiriman aktif
  syncShippingDependentSections();

  // Listener perubahan metode pengiriman
  document.addEventListener("change", (e) => {
    if (e.target && e.target.name === "shipping_method") {
      syncShippingDependentSections();
    }
  });

  // Handle submit
  const checkoutForm = document.getElementById("checkout-form");
  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    processCheckoutSubmission();
  });
}

function renderCheckoutOrderSummary(cart) {
  const container = document.getElementById("checkout-items-list");
  if (!container) return;

  let html = "";
  cart.forEach(item => {
    const detailsHtml = getCheckoutItemDetailsHtml(item);
    html += `
      <div style="display: flex; gap: 0.9rem; align-items: flex-start; padding: 0.85rem 0; border-bottom: 1px solid var(--border-light);">
        <img src="${item.image}" alt="${item.name}" style="width: 52px; height: 52px; border-radius: var(--radius-sm); object-fit: cover; flex-shrink: 0;" onerror="this.src='assets/images/placeholder.svg'">
        <div style="flex: 1; min-width: 0;">
          <div style="font-weight: 600; font-size: 0.9rem; line-height: 1.3;">${item.name}</div>
          ${detailsHtml}
          <div style="font-size: 0.82rem; color: var(--color-charcoal-light); margin-top: 3px;">
            ${item.quantity} × ${FLORE_CONFIG.formatRupiah(item.unitPrice)}
          </div>
        </div>
        <div style="font-weight: 700; font-size: 0.92rem; color: var(--color-charcoal); white-space: nowrap;">
          ${FLORE_CONFIG.formatRupiah(item.subtotal || item.unitPrice * item.quantity)}
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

function renderShippingOptions() {
  const container = document.getElementById("shipping-options-container");
  if (!container || !FLORE_CONFIG.shippingMethods) return;

  let html = "";
  FLORE_CONFIG.shippingMethods.forEach((method, index) => {
    const isChecked = index === 0 ? "checked" : "";
    const costText = method.cost === 0 ? "GRATIS" : FLORE_CONFIG.formatRupiah(method.cost);

    html += `
      <label class="shipping-option-card" style="display: flex; align-items: flex-start; gap: 1rem; padding: 1.1rem; border: 1.5px solid var(--border-medium); border-radius: var(--radius-md); margin-bottom: 0.9rem; cursor: pointer; transition: all var(--transition-fast);">
        <input type="radio" name="shipping_method" value="${method.id}" data-cost="${method.cost}" ${isChecked} style="margin-top: 4px; accent-color: var(--color-dusty-rose);">
        <div style="flex: 1;">
          <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 0.5rem;">
            <div style="font-weight: 600; font-size: 0.95rem; color: var(--color-charcoal);">${method.name}</div>
            <div style="font-weight: 700; color: var(--color-dusty-rose-dark); font-size: 0.95rem; white-space: nowrap;">${costText}</div>
          </div>
          <div style="font-size: 0.82rem; color: var(--color-charcoal-light); margin-top: 0.25rem;">${method.description}</div>
          <div style="font-size: 0.76rem; color: var(--color-sage-green-dark); font-weight: 600; margin-top: 0.25rem;"><i class="ri-time-line"></i> ${method.estimatedTime}</div>
        </div>
      </label>
    `;
  });

  container.innerHTML = html;
}

function renderPaymentMethodForShipping(shippingId) {
  const container = document.getElementById("payment-methods-info-container");
  if (!container || !FLORE_CONFIG.paymentMethods) return;

  const matchedPayments = FLORE_CONFIG.paymentMethods.filter(pm => pm.shippingId === shippingId);
  const subtitleEl = document.getElementById("payment-section-subtitle");
  if (subtitleEl) {
    subtitleEl.textContent = shippingId === "pickup-flore"
      ? "Karena Anda memilih Ambil Sendiri di FLORE, pembayaran dilakukan langsung di Studio FLORE."
      : "Karena Anda memilih Kurir Khusus FLORE, pembayaran dilakukan melalui Kurir (COD) saat pesanan tiba.";
  }

  let html = "";
  matchedPayments.forEach((pm, index) => {
    const isChecked = index === 0 ? "checked" : "";
    html += `
      <label class="payment-method-card" style="display: flex; align-items: flex-start; gap: 1rem; padding: 1.15rem; border: 1.5px solid var(--color-dusty-rose); border-radius: var(--radius-md); margin-bottom: 0.8rem; cursor: pointer; background-color: var(--color-soft-blush);">
        <input type="radio" name="payment_method" value="${pm.id}" ${isChecked} style="margin-top: 4px; accent-color: var(--color-dusty-rose);">
        <div style="flex: 1;">
          <div style="font-weight: 600; font-size: 0.95rem; color: var(--color-charcoal);">${pm.name}</div>
          <div style="font-size: 0.84rem; color: var(--color-charcoal-light); margin-top: 4px;">${pm.description}</div>
        </div>
      </label>
    `;
  });

  container.innerHTML = html;
}

function syncShippingDependentSections() {
  const selectedShippingRadio = document.querySelector("input[name='shipping_method']:checked");
  const shippingId = selectedShippingRadio ? selectedShippingRadio.value : "courier-flore";

  const addressFieldsWrap = document.getElementById("delivery-address-fields");
  const courierCostBanner = document.getElementById("courier-info-banner");
  const pickupInfoWrap = document.getElementById("pickup-studio-info");
  const scheduleTitle = document.getElementById("schedule-date-label");
  const slotTitle = document.getElementById("schedule-slot-label");

  const addressInput = document.getElementById("cust-address");
  const districtInput = document.getElementById("cust-district");

  if (shippingId === "pickup-flore") {
    if (addressFieldsWrap) addressFieldsWrap.style.display = "none";
    if (courierCostBanner) courierCostBanner.style.display = "none";
    if (pickupInfoWrap) pickupInfoWrap.style.display = "block";
    if (addressInput) addressInput.required = false;
    if (districtInput) districtInput.required = false;
    if (scheduleTitle) scheduleTitle.innerHTML = 'Tanggal Pengambilan <span class="required">*</span>';
    if (slotTitle) slotTitle.innerHTML = 'Slot Waktu Pengambilan <span class="required">*</span>';
  } else {
    if (addressFieldsWrap) addressFieldsWrap.style.display = "block";
    if (courierCostBanner) courierCostBanner.style.display = "flex";
    if (pickupInfoWrap) pickupInfoWrap.style.display = "none";
    if (addressInput) addressInput.required = true;
    if (districtInput) districtInput.required = true;
    if (scheduleTitle) scheduleTitle.innerHTML = 'Tanggal Pengiriman <span class="required">*</span>';
    if (slotTitle) slotTitle.innerHTML = 'Slot Waktu Pengantaran <span class="required">*</span>';
  }

  renderPaymentMethodForShipping(shippingId);
  updateCheckoutTotals();
}

function updateCheckoutTotals() {
  const subtotal = FLORE_CART.getSubtotal();
  const selectedShippingRadio = document.querySelector("input[name='shipping_method']:checked");
  const shippingCost = selectedShippingRadio ? parseInt(selectedShippingRadio.getAttribute("data-cost"), 10) : 0;
  const total = subtotal + shippingCost;

  const subtotalEl = document.getElementById("summary-subtotal");
  const shippingEl = document.getElementById("summary-shipping");
  const totalEl = document.getElementById("summary-total");

  if (subtotalEl) subtotalEl.textContent = FLORE_CONFIG.formatRupiah(subtotal);
  if (shippingEl) shippingEl.textContent = shippingCost === 0 ? "GRATIS" : FLORE_CONFIG.formatRupiah(shippingCost);
  if (totalEl) totalEl.textContent = FLORE_CONFIG.formatRupiah(total);
}

function processCheckoutSubmission() {
  const cart = FLORE_CART.getCart();
  if (cart.length === 0) {
    FLORE_UI.showToast("Keranjang belanja kosong.", "error");
    return;
  }

  const selectedShippingRadio = document.querySelector("input[name='shipping_method']:checked");
  const shippingMethodId = selectedShippingRadio ? selectedShippingRadio.value : "courier-flore";
  const shippingMethodObj = FLORE_CONFIG.shippingMethods.find(m => m.id === shippingMethodId) || FLORE_CONFIG.shippingMethods[0];
  const isPickup = shippingMethodObj.id === "pickup-flore";

  // Ambil data pelanggan
  const fullName = document.getElementById("cust-fullname")?.value.trim() || "";
  const phone = document.getElementById("cust-phone")?.value.trim() || "";
  const address = isPickup
    ? `Ambil Sendiri di Studio FLORE (${FLORE_CONFIG.store.address.street}, ${FLORE_CONFIG.store.address.city})`
    : (document.getElementById("cust-address")?.value.trim() || "");
  const city = isPickup ? FLORE_CONFIG.store.address.city : (document.getElementById("cust-city")?.value.trim() || "Kabupaten Sukoharjo");
  const district = isPickup ? "Bendosari" : (document.getElementById("cust-district")?.value.trim() || "");
  const village = isPickup ? "Jombor" : (document.getElementById("cust-village")?.value.trim() || "");
  const postalCode = isPickup ? FLORE_CONFIG.store.address.postalCode : (document.getElementById("cust-postal")?.value.trim() || "");
  const landmark = isPickup ? "FLORE Studio Sukoharjo" : (document.getElementById("cust-landmark")?.value.trim() || "");
  const notes = document.getElementById("cust-notes")?.value.trim() || "";

  const deliveryDate = document.getElementById("delivery-date")?.value || "";
  const deliverySlot = document.getElementById("delivery-timeslot")?.value || "";

  // Validasi kolom wajib
  if (!fullName) {
    FLORE_UI.showToast("Harap isi Nama Lengkap penerima.", "warning");
    document.getElementById("cust-fullname")?.focus();
    return;
  }

  if (!phone || phone.length < 9) {
    FLORE_UI.showToast("Harap masukkan Nomor WhatsApp yang valid (contoh: 08123456789).", "warning");
    document.getElementById("cust-phone")?.focus();
    return;
  }

  if (!isPickup) {
    if (!address) {
      FLORE_UI.showToast("Harap isi Alamat Lengkap pengantaran.", "warning");
      document.getElementById("cust-address")?.focus();
      return;
    }

    if (!district) {
      FLORE_UI.showToast("Harap isi Kecamatan pengantaran.", "warning");
      document.getElementById("cust-district")?.focus();
      return;
    }
  }

  const shippingCost = shippingMethodObj.cost;

  // Ambil pilihan pembayaran yang sesuai metode pengiriman
  const selectedPaymentRadio = document.querySelector("input[name='payment_method']:checked");
  const paymentMethodId = selectedPaymentRadio ? selectedPaymentRadio.value : (isPickup ? "pay-studio" : "cod-courier");
  const paymentMethodObj = FLORE_CONFIG.paymentMethods.find(m => m.id === paymentMethodId)
    || FLORE_CONFIG.paymentMethods.find(m => m.shippingId === shippingMethodObj.id);

  const subtotal = FLORE_CART.getSubtotal();
  const total = subtotal + shippingCost;

  const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const orderId = `FLR-${dateStr}-${randomSuffix}`;

  const orderData = {
    orderId,
    createdAt: new Date().toISOString(),
    customer: {
      fullName,
      phone,
      address,
      city,
      district,
      village,
      postalCode,
      landmark
    },
    deliverySchedule: {
      date: deliveryDate,
      timeSlot: deliverySlot
    },
    shipping: shippingMethodObj,
    paymentMethod: paymentMethodObj,
    subtotal,
    shippingCost,
    total,
    notes,
    items: cart
  };

  try {
    localStorage.setItem(FLORE_STORAGE_KEYS.CHECKOUT_DATA, JSON.stringify(orderData));
  } catch (e) {
    console.error("Gagal menyimpan order data:", e);
  }

  window.location.href = "order-confirmation.html";
}

// ==========================================
// 2. HALAMAN ORDER CONFIRMATION (order-confirmation.html)
// ==========================================
function initOrderConfirmationPage() {
  let orderData = null;
  try {
    const raw = localStorage.getItem(FLORE_STORAGE_KEYS.CHECKOUT_DATA);
    if (raw) orderData = JSON.parse(raw);
  } catch (e) {
    console.error(e);
  }

  if (!orderData) {
    const container = document.getElementById("order-confirmation-container");
    if (container) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon"><i class="ri-file-warning-line"></i></div>
          <h3>Data Pesanan Tidak Ditemukan</h3>
          <p>Belum ada transaksi checkout aktif saat ini.</p>
          <a href="shop.html" class="btn btn-primary">Kembali ke Katalog Bunga</a>
        </div>
      `;
    }
    return;
  }

  const waUrl = FLORE_WHATSAPP.buildWhatsAppUrl(orderData);
  const rawMessage = FLORE_WHATSAPP.generateOrderMessage(orderData);

  const orderIdEl = document.getElementById("confirm-order-id");
  if (orderIdEl) orderIdEl.textContent = `#${orderData.orderId}`;

  const custNameEl = document.getElementById("confirm-customer-name");
  if (custNameEl) custNameEl.textContent = orderData.customer.fullName;

  const totalEl = document.getElementById("confirm-total-amount");
  if (totalEl) totalEl.textContent = FLORE_CONFIG.formatRupiah(orderData.total);

  const addressEl = document.getElementById("confirm-delivery-address");
  if (addressEl) {
    if (orderData.shipping && orderData.shipping.id === "pickup-flore") {
      addressEl.textContent = `Ambil Sendiri di Studio FLORE — ${FLORE_CONFIG.store.address.street}, ${FLORE_CONFIG.store.address.city}`;
    } else {
      addressEl.textContent = `${orderData.customer.address}, Kec. ${orderData.customer.district}, ${orderData.customer.city}`;
    }
  }

  const shippingEl = document.getElementById("confirm-shipping-method");
  if (shippingEl && orderData.shipping) {
    shippingEl.textContent = `${orderData.shipping.name} (${orderData.shippingCost === 0 ? 'GRATIS' : FLORE_CONFIG.formatRupiah(orderData.shippingCost)})`;
  }

  const paymentEl = document.getElementById("confirm-payment-method");
  if (paymentEl && orderData.paymentMethod) {
    paymentEl.textContent = orderData.paymentMethod.name;
  }

  const notesEl = document.getElementById("confirm-customer-notes");
  if (notesEl) {
    notesEl.textContent = orderData.notes && orderData.notes.trim() !== "" ? orderData.notes : "-";
  }

  const itemsContainer = document.getElementById("confirm-items-table");
  if (itemsContainer) {
    let itemsHtml = "";
    orderData.items.forEach((item) => {
      const varHtml = getCheckoutItemDetailsHtml(item);
      itemsHtml += `
        <tr style="border-bottom: 1px solid var(--border-light);">
          <td style="padding: 0.8rem 0; font-weight: 600;">
            ${item.name}
            ${varHtml}
          </td>
          <td style="padding: 0.8rem; text-align: center;">${item.quantity}</td>
          <td style="padding: 0.8rem 0; text-align: right; font-weight: 700;">${FLORE_CONFIG.formatRupiah(item.subtotal || item.unitPrice * item.quantity)}</td>
        </tr>
      `;
    });

    itemsContainer.innerHTML = itemsHtml;
  }

  const waBtn = document.getElementById("btn-send-whatsapp-order");
  if (waBtn) {
    waBtn.href = waUrl;
    waBtn.addEventListener("click", () => {
      FLORE_CART.clearCart();
    });
  }

  const copyBtn = document.getElementById("btn-copy-order-text");
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(rawMessage).then(() => {
        FLORE_UI.showToast("Teks pesanan berhasil disalin ke clipboard!", "success");
      }).catch(() => {
        FLORE_UI.showToast("Gagal menyalin teks, silakan salin manual.", "error");
      });
    });
  }

  const previewBox = document.getElementById("confirm-message-preview");
  if (previewBox) {
    previewBox.textContent = rawMessage;
  }
}
