/**
 * FLORE - Fresh Flower Market & Home Decor
 * Checkout Page Logic (checkout.js)
 *
 * Menangani:
 * - Validasi data pelanggan
 * - Dropdown alamat bertingkat khusus Solo Raya (Provinsi -> Kab/Kota -> Kecamatan -> Kelurahan/Desa -> Detail)
 * - Penjadwalan pengiriman WIB (Asia/Jakarta), jam operasional 08.00-20.00 WIB, interval 2 jam, persiapan min 3 jam
 * - 2 opsi pengiriman resmi (Kurir Khusus FLORE & Ambil Sendiri di FLORE)
 * - 3 metode pembayaran (QRIS Penuh, DP 50%, & Pembayaran Langsung di Studio) + kalkulasi DP 50%
 * - Halaman konfirmasi & integrasi WhatsApp Click to Chat
 */

const FLORE_SCHEDULE = {
  getWibParts: function (nowDate = new Date()) {
    const formatter = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Jakarta",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23"
    });
    const parts = {};
    formatter.formatToParts(nowDate).forEach(p => {
      if (p.type !== "literal") parts[p.type] = p.value;
    });
    const hourNum = parts.hour === "24" ? 0 : parseInt(parts.hour, 10);
    const minuteNum = parseInt(parts.minute, 10);
    const hourStr = String(hourNum).padStart(2, "0");
    return {
      year: parseInt(parts.year, 10),
      month: parseInt(parts.month, 10),
      day: parseInt(parts.day, 10),
      hour: hourNum,
      minute: minuteNum,
      second: parseInt(parts.second, 10),
      dateStr: `${parts.year}-${parts.month}-${parts.day}`,
      timeDisplay: `${hourStr}.${parts.minute} WIB`
    };
  },

  addDaysToDateStr: function (dateStr, days) {
    const [y, m, d] = dateStr.split("-").map(Number);
    const utc = new Date(Date.UTC(y, m - 1, d + days));
    return utc.toISOString().slice(0, 10);
  },

  getWibSlotStartEpochMs: function (dateStr, slotObj) {
    const [y, m, d] = dateStr.split("-").map(Number);
    // WIB adalah UTC+7 tetap tanpa DST
    return Date.UTC(y, m - 1, d, slotObj.startHour - 7, slotObj.startMinute || 0, 0);
  },

  getAvailableSlotsForDate: function (dateStr, nowDate = new Date()) {
    if (!dateStr || !FLORE_CONFIG.deliveryTimeSlots) return [];
    const prepHours = FLORE_CONFIG.minPreparationHours || 3;
    const minReadyEpochMs = nowDate.getTime() + prepHours * 60 * 60 * 1000;
    const todayWib = this.getWibParts(nowDate).dateStr;

    if (dateStr < todayWib) return [];

    return FLORE_CONFIG.deliveryTimeSlots.filter(slot => {
      const slotStartMs = this.getWibSlotStartEpochMs(dateStr, slot);
      return slotStartMs >= minReadyEpochMs;
    });
  },

  getEarliestAvailableSchedule: function (nowDate = new Date()) {
    const todayWib = this.getWibParts(nowDate).dateStr;
    const todaySlots = this.getAvailableSlotsForDate(todayWib, nowDate);
    if (todaySlots.length > 0) {
      return {
        todayWib,
        minDate: todayWib,
        directedToNextDay: false,
        slots: todaySlots
      };
    }
    const tomorrowWib = this.addDaysToDateStr(todayWib, 1);
    return {
      todayWib,
      minDate: tomorrowWib,
      directedToNextDay: true,
      slots: this.getAvailableSlotsForDate(tomorrowWib, nowDate)
    };
  },

  isSlotStillAvailable: function (dateStr, slotValue, nowDate = new Date()) {
    const earliest = this.getEarliestAvailableSchedule(nowDate);
    if (!dateStr || dateStr < earliest.minDate) return false;
    const slots = this.getAvailableSlotsForDate(dateStr, nowDate);
    return slots.some(s => s.label === slotValue || s.id === slotValue);
  }
};

if (typeof window !== "undefined") {
  window.FLORE_SCHEDULE = FLORE_SCHEDULE;
}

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
  initDeliveryScheduleControls();
  initSoloRayaAddressDropdowns();
  renderShippingOptions();
  syncShippingDependentSections();

  // Listener perubahan metode pengiriman & pembayaran
  document.addEventListener("change", (e) => {
    if (e.target && e.target.name === "shipping_method") {
      syncShippingDependentSections();
    } else if (e.target && e.target.name === "payment_method") {
      updatePaymentCardHighlights();
      updateCheckoutTotals();
    }
  });

  // Handle submit
  const checkoutForm = document.getElementById("checkout-form");
  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    processCheckoutSubmission();
  });
}

function initDeliveryScheduleControls() {
  const dateInput = document.getElementById("delivery-date");
  const timeSlotSelect = document.getElementById("delivery-timeslot");
  if (!dateInput || !timeSlotSelect) return;

  function refreshSchedule(preserveSelectedSlot = false) {
    const now = new Date();
    const wibNow = FLORE_SCHEDULE.getWibParts(now);
    const earliest = FLORE_SCHEDULE.getEarliestAvailableSchedule(now);

    dateInput.min = earliest.minDate;
    if (!dateInput.value || dateInput.value < earliest.minDate) {
      dateInput.value = earliest.minDate;
    }

    const chosenDate = dateInput.value;
    const availableSlots = FLORE_SCHEDULE.getAvailableSlotsForDate(chosenDate, now);
    const prevSlot = preserveSelectedSlot ? timeSlotSelect.value : "";

    timeSlotSelect.innerHTML = "";

    if (availableSlots.length === 0) {
      const nextEarliest = FLORE_SCHEDULE.getEarliestAvailableSchedule(now);
      dateInput.value = nextEarliest.minDate;
      const nextSlots = FLORE_SCHEDULE.getAvailableSlotsForDate(nextEarliest.minDate, now);
      nextSlots.forEach(slot => {
        const opt = document.createElement("option");
        opt.value = slot.label;
        opt.textContent = slot.label;
        timeSlotSelect.appendChild(opt);
      });
      FLORE_UI.showToast(
        "Slot hari ini sudah lewat atau kurang dari 3 jam persiapan. Jadwal otomatis diarahkan ke tanggal berikutnya.",
        "info"
      );
    } else {
      availableSlots.forEach(slot => {
        const opt = document.createElement("option");
        opt.value = slot.label;
        opt.textContent = slot.label;
        timeSlotSelect.appendChild(opt);
      });
      if (prevSlot && availableSlots.some(s => s.label === prevSlot)) {
        timeSlotSelect.value = prevSlot;
      }
    }

    const dynamicInfoEl = document.getElementById("schedule-dynamic-info");
    if (dynamicInfoEl) {
      if (earliest.directedToNextDay && dateInput.value === earliest.minDate) {
        dynamicInfoEl.textContent = `Waktu saat ini ${wibNow.timeDisplay}. Slot hari ini sudah tidak memenuhi minimal persiapan 3 jam — silakan pilih jadwal mulai besok (${earliest.minDate}).`;
      } else {
        dynamicInfoEl.textContent = `Waktu WIB saat ini: ${wibNow.timeDisplay} • Menampilkan ${timeSlotSelect.options.length} slot tersedia untuk tanggal ${dateInput.value}.`;
      }
    }
  }

  refreshSchedule(false);

  dateInput.addEventListener("change", () => {
    const now = new Date();
    const earliest = FLORE_SCHEDULE.getEarliestAvailableSchedule(now);
    if (!dateInput.value || dateInput.value < earliest.minDate) {
      FLORE_UI.showToast("Tanggal yang dipilih sudah lewat atau tidak memiliki slot yang tersedia.", "warning");
      dateInput.value = earliest.minDate;
    }
    refreshSchedule(false);
  });
}

function initSoloRayaAddressDropdowns() {
  const citySelect = document.getElementById("cust-city");
  const districtSelect = document.getElementById("cust-district");
  const villageSelect = document.getElementById("cust-village");
  const outsideToggle = document.getElementById("btn-toggle-outside-soloraya");
  const outsideAlert = document.getElementById("outside-soloraya-alert");

  if (outsideToggle && outsideAlert) {
    outsideToggle.addEventListener("click", () => {
      const isHidden = outsideAlert.style.display === "none";
      outsideAlert.style.display = isHidden ? "block" : "none";
    });
  }

  if (!citySelect || !districtSelect || !villageSelect || typeof FLORE_SOLORAYA_REGIONS === "undefined") return;

  citySelect.innerHTML = '<option value="">-- Pilih Kabupaten / Kota Solo Raya --</option>';
  FLORE_SOLORAYA_REGIONS.regencies.forEach(reg => {
    const opt = document.createElement("option");
    opt.value = reg.name;
    opt.textContent = reg.name;
    citySelect.appendChild(opt);
  });

  function resetDistrictDropdown() {
    districtSelect.innerHTML = '<option value="">-- Pilih Kecamatan --</option>';
    districtSelect.value = "";
    districtSelect.disabled = true;
  }

  function resetVillageDropdown() {
    villageSelect.innerHTML = '<option value="">-- Pilih Kelurahan / Desa --</option>';
    villageSelect.value = "";
    villageSelect.disabled = true;
  }

  citySelect.addEventListener("change", () => {
    resetDistrictDropdown();
    resetVillageDropdown();

    const selectedReg = FLORE_SOLORAYA_REGIONS.regencies.find(r => r.name === citySelect.value);
    if (!selectedReg) return;

    selectedReg.districts.forEach(dist => {
      const opt = document.createElement("option");
      opt.value = dist.name;
      opt.textContent = dist.name;
      districtSelect.appendChild(opt);
    });
    districtSelect.disabled = false;
  });

  districtSelect.addEventListener("change", () => {
    resetVillageDropdown();

    const selectedReg = FLORE_SOLORAYA_REGIONS.regencies.find(r => r.name === citySelect.value);
    if (!selectedReg) return;
    const selectedDist = selectedReg.districts.find(d => d.name === districtSelect.value);
    if (!selectedDist) return;

    selectedDist.villages.forEach(vill => {
      const opt = document.createElement("option");
      opt.value = vill;
      opt.textContent = vill;
      villageSelect.appendChild(opt);
    });
    villageSelect.disabled = false;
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

function getEligiblePaymentMethods(shippingId) {
  if (!FLORE_CONFIG.paymentMethods) return [];
  return FLORE_CONFIG.paymentMethods.filter(pm => {
    if (pm.shippingScope === "pickup-only") {
      return shippingId === "pickup-flore";
    }
    return true;
  });
}

function renderPaymentMethodForShipping(shippingId) {
  const container = document.getElementById("payment-methods-info-container");
  if (!container || !FLORE_CONFIG.paymentMethods) return;

  const previouslySelected = document.querySelector("input[name='payment_method']:checked")?.value || "";
  const matchedPayments = getEligiblePaymentMethods(shippingId);
  const selectedId = matchedPayments.some(pm => pm.id === previouslySelected)
    ? previouslySelected
    : (matchedPayments[0]?.id || "qris-full");

  const subtitleEl = document.getElementById("payment-section-subtitle");
  if (subtitleEl) {
    subtitleEl.textContent = shippingId === "pickup-flore"
      ? "Pilih QRIS (Pembayaran Penuh), DP 50%, atau Pembayaran Langsung di Studio FLORE."
      : "Pilih metode pembayaran QRIS (Pembayaran Penuh) atau DP 50%. Konfirmasi dilakukan via WhatsApp admin.";
  }

  const subtotal = FLORE_CART.getSubtotal();
  const selectedShippingRadio = document.querySelector("input[name='shipping_method']:checked");
  const shippingCost = selectedShippingRadio ? parseInt(selectedShippingRadio.getAttribute("data-cost"), 10) : 0;
  const total = subtotal + shippingCost;
  const dpAmount = Math.round(total * 0.5);
  const remainingAmount = total - dpAmount;

  let html = "";
  matchedPayments.forEach((pm) => {
    const isChecked = pm.id === selectedId ? "checked" : "";
    let extraHtml = "";
    if (pm.id === "dp-50") {
      extraHtml = `
        <div id="dp-50-inline-calc" style="margin-top: 0.65rem; padding: 0.65rem 0.85rem; background-color: var(--color-white); border: 1px dashed var(--color-dusty-rose); border-radius: var(--radius-sm); font-size: 0.82rem; display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem;">
          <div>
            <span style="color: var(--color-charcoal-muted); display: block; font-size: 0.74rem;">Nominal DP 50%</span>
            <strong id="dp-inline-amount" style="color: var(--color-dusty-rose-dark);">${FLORE_CONFIG.formatRupiah(dpAmount)}</strong>
          </div>
          <div>
            <span style="color: var(--color-charcoal-muted); display: block; font-size: 0.74rem;">Sisa Pelunasan (50%)</span>
            <strong id="dp-inline-remaining" style="color: var(--color-charcoal);">${FLORE_CONFIG.formatRupiah(remainingAmount)}</strong>
          </div>
        </div>
      `;
    }

    html += `
      <label class="payment-method-card" style="display: flex; align-items: flex-start; gap: 1rem; padding: 1.15rem; border: 1.5px solid var(--border-medium); border-radius: var(--radius-md); margin-bottom: 0.8rem; cursor: pointer; transition: all var(--transition-fast);">
        <input type="radio" name="payment_method" value="${pm.id}" ${isChecked} style="margin-top: 4px; accent-color: var(--color-dusty-rose);">
        <div style="flex: 1;">
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; flex-wrap: wrap;">
            <div style="font-weight: 600; font-size: 0.95rem; color: var(--color-charcoal);">${pm.name}</div>
            ${pm.badge ? `<span class="badge badge-bestseller" style="font-size: 0.68rem;">${pm.badge}</span>` : ""}
          </div>
          <div style="font-size: 0.84rem; color: var(--color-charcoal-light); margin-top: 4px;">${pm.description}</div>
          ${extraHtml}
        </div>
      </label>
    `;
  });

  container.innerHTML = html;
  updatePaymentCardHighlights();
}

function updatePaymentCardHighlights() {
  document.querySelectorAll(".payment-method-card").forEach(card => {
    const radio = card.querySelector("input[name='payment_method']");
    if (radio && radio.checked) {
      card.style.borderColor = "var(--color-dusty-rose)";
      card.style.backgroundColor = "var(--color-soft-blush)";
    } else {
      card.style.borderColor = "var(--border-medium)";
      card.style.backgroundColor = "var(--color-white)";
    }
  });
}

function syncShippingDependentSections() {
  const selectedShippingRadio = document.querySelector("input[name='shipping_method']:checked");
  const shippingId = selectedShippingRadio ? selectedShippingRadio.value : "courier-flore";

  const addressFieldsWrap = document.getElementById("delivery-address-fields");
  const courierCostBanner = document.getElementById("courier-info-banner");
  const pickupInfoWrap = document.getElementById("pickup-studio-info");
  const scheduleTitle = document.getElementById("schedule-date-label");
  const slotTitle = document.getElementById("schedule-slot-label");

  const cityInput = document.getElementById("cust-city");
  const districtInput = document.getElementById("cust-district");
  const villageInput = document.getElementById("cust-village");
  const streetInput = document.getElementById("cust-street");
  const houseNumberInput = document.getElementById("cust-house-number");

  const isPickup = shippingId === "pickup-flore";

  if (isPickup) {
    if (addressFieldsWrap) addressFieldsWrap.style.display = "none";
    if (courierCostBanner) courierCostBanner.style.display = "none";
    if (pickupInfoWrap) pickupInfoWrap.style.display = "block";
    [cityInput, districtInput, villageInput, streetInput, houseNumberInput].forEach(el => {
      if (el) el.required = false;
    });
    if (scheduleTitle) scheduleTitle.innerHTML = 'Tanggal Pengambilan <span class="required">*</span>';
    if (slotTitle) slotTitle.innerHTML = 'Slot Waktu Pengambilan (WIB) <span class="required">*</span>';
  } else {
    if (addressFieldsWrap) addressFieldsWrap.style.display = "block";
    if (courierCostBanner) courierCostBanner.style.display = "flex";
    if (pickupInfoWrap) pickupInfoWrap.style.display = "none";
    [cityInput, districtInput, villageInput, streetInput, houseNumberInput].forEach(el => {
      if (el) el.required = true;
    });
    if (scheduleTitle) scheduleTitle.innerHTML = 'Tanggal Pengiriman <span class="required">*</span>';
    if (slotTitle) slotTitle.innerHTML = 'Slot Waktu Pengantaran (WIB) <span class="required">*</span>';
  }

  renderPaymentMethodForShipping(shippingId);
  updateCheckoutTotals();
}

function updateCheckoutTotals() {
  const subtotal = FLORE_CART.getSubtotal();
  const selectedShippingRadio = document.querySelector("input[name='shipping_method']:checked");
  const shippingCost = selectedShippingRadio ? parseInt(selectedShippingRadio.getAttribute("data-cost"), 10) : 0;
  const total = subtotal + shippingCost;
  const dpAmount = Math.round(total * 0.5);
  const remainingAmount = total - dpAmount;

  const subtotalEl = document.getElementById("summary-subtotal");
  const shippingEl = document.getElementById("summary-shipping");
  const totalEl = document.getElementById("summary-total");
  const breakdownEl = document.getElementById("summary-payment-breakdown");
  const dpInlineAmt = document.getElementById("dp-inline-amount");
  const dpInlineRem = document.getElementById("dp-inline-remaining");

  if (subtotalEl) subtotalEl.textContent = FLORE_CONFIG.formatRupiah(subtotal);
  if (shippingEl) shippingEl.textContent = shippingCost === 0 ? "GRATIS" : FLORE_CONFIG.formatRupiah(shippingCost);
  if (totalEl) totalEl.textContent = FLORE_CONFIG.formatRupiah(total);
  if (dpInlineAmt) dpInlineAmt.textContent = FLORE_CONFIG.formatRupiah(dpAmount);
  if (dpInlineRem) dpInlineRem.textContent = FLORE_CONFIG.formatRupiah(remainingAmount);

  const selectedPaymentId = document.querySelector("input[name='payment_method']:checked")?.value || "qris-full";
  if (breakdownEl) {
    if (selectedPaymentId === "dp-50") {
      breakdownEl.innerHTML = `
        <div style="font-weight: 700; color: var(--color-dusty-rose-dark); margin-bottom: 0.4rem;">
          <i class="ri-percent-line"></i> Rincian Pembayaran DP 50%
        </div>
        <div style="display: flex; justify-content: space-between; margin-bottom: 0.25rem;">
          <span>DP 50% (Konfirmasi Pesanan):</span>
          <strong>${FLORE_CONFIG.formatRupiah(dpAmount)}</strong>
        </div>
        <div style="display: flex; justify-content: space-between;">
          <span>Sisa Pembayaran (50%):</span>
          <strong>${FLORE_CONFIG.formatRupiah(remainingAmount)}</strong>
        </div>
      `;
    } else if (selectedPaymentId === "pay-studio") {
      breakdownEl.innerHTML = `
        <div style="font-weight: 700; color: var(--color-sage-green-dark); margin-bottom: 0.25rem;">
          <i class="ri-store-2-line"></i> Pembayaran Langsung di Studio
        </div>
        <div style="display: flex; justify-content: space-between;">
          <span>Dibayar saat pengambilan:</span>
          <strong>${FLORE_CONFIG.formatRupiah(total)}</strong>
        </div>
      `;
    } else {
      breakdownEl.innerHTML = `
        <div style="font-weight: 700; color: var(--color-dusty-rose-dark); margin-bottom: 0.25rem;">
          <i class="ri-qr-code-line"></i> QRIS (Pembayaran Penuh)
        </div>
        <div style="display: flex; justify-content: space-between;">
          <span>Total dibayar via QRIS:</span>
          <strong>${FLORE_CONFIG.formatRupiah(total)}</strong>
        </div>
      `;
    }
  }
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
  const province = "Jawa Tengah";
  const city = isPickup ? FLORE_CONFIG.store.address.city : (document.getElementById("cust-city")?.value.trim() || "");
  const district = isPickup ? "Grogol" : (document.getElementById("cust-district")?.value.trim() || "");
  const village = isPickup ? "Madegondo" : (document.getElementById("cust-village")?.value.trim() || "");
  const street = isPickup ? FLORE_CONFIG.store.address.street : (document.getElementById("cust-street")?.value.trim() || "");
  const houseNumber = isPickup ? "" : (document.getElementById("cust-house-number")?.value.trim() || "");
  const rtRw = isPickup ? "" : (document.getElementById("cust-rtrw")?.value.trim() || "");
  const hamlet = isPickup ? "Dusun III" : (document.getElementById("cust-hamlet")?.value.trim() || "");
  const landmark = isPickup ? "FLORE Studio Sukoharjo" : (document.getElementById("cust-landmark")?.value.trim() || "");
  const notes = document.getElementById("cust-notes")?.value.trim() || "";

  const address = isPickup
    ? `Ambil Sendiri di Studio FLORE (${FLORE_CONFIG.store.address.street}, ${FLORE_CONFIG.store.address.city})`
    : [street, houseNumber ? `No. ${houseNumber}` : "", rtRw, hamlet ? `Dusun/Lingk. ${hamlet}` : ""].filter(Boolean).join(", ");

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

  // Validasi jadwal WIB terhadap waktu checkout aktual
  if (!FLORE_SCHEDULE.isSlotStillAvailable(deliveryDate, deliverySlot, new Date())) {
    FLORE_UI.showToast("Slot waktu pengiriman yang dipilih sudah lewat atau kurang dari 3 jam persiapan. Silakan pilih jadwal terbaru.", "warning");
    initDeliveryScheduleControls();
    return;
  }

  if (!isPickup) {
    if (!city) {
      FLORE_UI.showToast("Harap pilih Kabupaten / Kota di wilayah Solo Raya.", "warning");
      document.getElementById("cust-city")?.focus();
      return;
    }
    if (!district) {
      FLORE_UI.showToast("Harap pilih Kecamatan tujuan.", "warning");
      document.getElementById("cust-district")?.focus();
      return;
    }
    if (!village) {
      FLORE_UI.showToast("Harap pilih Kelurahan / Desa tujuan.", "warning");
      document.getElementById("cust-village")?.focus();
      return;
    }
    if (!street) {
      FLORE_UI.showToast("Harap isi Nama Jalan pengantaran.", "warning");
      document.getElementById("cust-street")?.focus();
      return;
    }
    if (!houseNumber) {
      FLORE_UI.showToast("Harap isi Nomor Rumah / Gedung pengantaran.", "warning");
      document.getElementById("cust-house-number")?.focus();
      return;
    }
  }

  const shippingCost = shippingMethodObj.cost;

  // Ambil pilihan pembayaran yang valid
  const eligiblePayments = getEligiblePaymentMethods(shippingMethodObj.id);
  const selectedPaymentRadio = document.querySelector("input[name='payment_method']:checked");
  const paymentMethodId = selectedPaymentRadio ? selectedPaymentRadio.value : eligiblePayments[0].id;
  const paymentMethodObj = eligiblePayments.find(m => m.id === paymentMethodId) || eligiblePayments[0];

  const subtotal = FLORE_CART.getSubtotal();
  const total = subtotal + shippingCost;
  const dpAmount = paymentMethodObj.id === "dp-50" ? Math.round(total * 0.5) : null;
  const remainingAmount = dpAmount !== null ? total - dpAmount : 0;

  const wibNow = FLORE_SCHEDULE.getWibParts(new Date());
  const dateStr = wibNow.dateStr.replace(/-/g, "");
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const orderId = `FLR-${dateStr}-${randomSuffix}`;

  const orderData = {
    orderId,
    createdAt: new Date().toISOString(),
    customer: {
      fullName,
      phone,
      province,
      address,
      street,
      houseNumber,
      rtRw,
      hamlet,
      city,
      district,
      village,
      landmark
    },
    deliverySchedule: {
      date: deliveryDate,
      timeSlot: deliverySlot
    },
    shipping: shippingMethodObj,
    paymentMethod: paymentMethodObj,
    paymentBreakdown: {
      dpAmount,
      remainingAmount
    },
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
      addressEl.textContent = `Ambil Sendiri di Studio FLORE — ${FLORE_CONFIG.store.address.street}, ${FLORE_CONFIG.store.address.city}, Jawa Tengah ${FLORE_CONFIG.store.address.postalCode}`;
    } else {
      const c = orderData.customer;
      const parts = [
        c.address,
        c.village ? `Kel/Desa ${c.village}` : "",
        c.district ? `Kec. ${c.district}` : "",
        c.city,
        c.province || "Jawa Tengah"
      ].filter(Boolean);
      addressEl.textContent = parts.join(", ") + (c.landmark ? ` (Patokan: ${c.landmark})` : "");
    }
  }

  const scheduleEl = document.getElementById("confirm-delivery-schedule");
  if (scheduleEl && orderData.deliverySchedule) {
    scheduleEl.textContent = `${orderData.deliverySchedule.date} • ${orderData.deliverySchedule.timeSlot}`;
  }

  const shippingEl = document.getElementById("confirm-shipping-method");
  if (shippingEl && orderData.shipping) {
    shippingEl.textContent = `${orderData.shipping.name} (${orderData.shippingCost === 0 ? "GRATIS" : FLORE_CONFIG.formatRupiah(orderData.shippingCost)})`;
  }

  const paymentEl = document.getElementById("confirm-payment-method");
  if (paymentEl && orderData.paymentMethod) {
    if (orderData.paymentMethod.id === "dp-50") {
      const dpAmt = orderData.paymentBreakdown?.dpAmount ?? Math.round(orderData.total * 0.5);
      const remAmt = orderData.paymentBreakdown?.remainingAmount ?? (orderData.total - dpAmt);
      paymentEl.innerHTML = `${orderData.paymentMethod.name}<br><small style="color: var(--color-dusty-rose-dark); font-weight: 600;">DP 50%: ${FLORE_CONFIG.formatRupiah(dpAmt)} • Sisa: ${FLORE_CONFIG.formatRupiah(remAmt)}</small>`;
    } else {
      paymentEl.textContent = orderData.paymentMethod.name;
    }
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
