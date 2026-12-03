/**
 * FLORE - Fresh Flower Market & Home Decor
 * Custom Bouquet Studio Logic (custom-bouquet.js)
 * 
 * Mendukung pemilihan MULTI-FLOWER dalam satu rangkaian buket:
 * - Pelanggan dapat memilih lebih dari satu jenis bunga sekaligus
 * - Setiap pilihan bunga memiliki pengaturan independen: Jenis Bunga, Grade, Warna, & Jumlah Tangkai
 * - Tombol "Tambah Jenis Bunga" untuk menambah baris bunga baru
 * - Setiap baris bunga dapat dihapus secara terpisah
 * - Perhitungan harga otomatis per bunga (berdasarkan grade x jumlah tangkai) + wrapping + pita + kartu + jasa rangkai
 * - Data komposisi lengkap tersimpan ke keranjang dan diteruskan ke pesan WhatsApp
 */

const CUSTOM_BOUQUET_OPTIONS = {
  flowers: [
    {
      id: "rose",
      name: "Mawar Segar",
      pricePerStem: 15000,
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80",
      colors: ["Merah Merona", "Putih Murni", "Soft Pink", "Warm Peach", "Sunny Yellow"]
    },
    {
      id: "tulip",
      name: "Tulip Holland Import",
      pricePerStem: 35000,
      image: "https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=600&q=80",
      colors: ["Blush Pink", "Snow White", "Lilac Purple", "Sunshine Yellow", "Scarlet Red"]
    },
    {
      id: "lily",
      name: "Lily Oriental Casablanca",
      pricePerStem: 45000,
      image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=600&q=80",
      colors: ["Casablanca White", "Stargazer Pink", "Golden Bellona"]
    },
    {
      id: "sunflower",
      name: "Bunga Matahari Vincent",
      pricePerStem: 20000,
      image: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=600&q=80",
      colors: ["Golden Yellow Sunshine"]
    },
    {
      id: "hydrangea",
      name: "Hydrangea Hortensia Jumbo",
      pricePerStem: 38000,
      image: "https://images.unsplash.com/photo-1507290439931-a861b5a38200?auto=format&fit=crop&w=600&q=80",
      colors: ["Sky Celestial Blue", "Antique Soft Pink", "Emerald White", "Royal Purple"]
    },
    {
      id: "lisianthus",
      name: "Lisianthus Eustoma",
      pricePerStem: 24000,
      image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=600&q=80",
      colors: ["Lilac Rim", "Champagne Nude", "Blush Pink", "Bridal White"]
    },
    {
      id: "babys-breath",
      name: "Baby's Breath Cloud",
      pricePerStem: 25000,
      image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80",
      colors: ["Pure Natural White", "Tinted Pastel Pink", "Tinted Baby Blue"]
    },
    {
      id: "carnation",
      name: "Anyelir Carnation",
      pricePerStem: 14000,
      image: "https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=600&q=80",
      colors: ["Vintage Peach", "Pastel Pink", "Classic Crimson", "Pure White"]
    }
  ],

  grades: [
    { id: "grade-a", name: "Grade A (Standard Florist)", priceMultiplier: 1.0 },
    { id: "grade-premium", name: "Grade Premium (Large Bloom)", priceMultiplier: 1.35 },
    { id: "grade-luxury", name: "Grade Luxury (Import Select)", priceMultiplier: 1.7 }
  ],

  wrappingTypes: [
    { id: "korean-matte", name: "Korean Matte Waterproof Film", price: 20000, description: "Kertas doff halus tahan air standar florist Seoul." },
    { id: "rustic-kraft", name: "Natural Rustic Brown Kraft", price: 15000, description: "Kertas daur ulang bernuansa hangat dan earthy." },
    { id: "frosted-cellophane", name: "Frosted Cloud Cellophane", price: 22000, description: "Lapisan transparan lembut berembun anggun." },
    { id: "velvet-dual", name: "Dual-Tone Velvet Paper", price: 28000, description: "Kertas dua sisi dengan sentuhan beludru mewah." }
  ],

  wrappingColors: [
    { id: "dusty-rose", name: "Dusty Rose Pink", hex: "#D9A7B5" },
    { id: "sage-green", name: "Sage Botanical Green", hex: "#A8B6A0" },
    { id: "soft-blush", name: "Soft Blush Cream", hex: "#F8EDEF" },
    { id: "pure-white", name: "Pure Arctic White", hex: "#FFFFFF" },
    { id: "midnight-black", name: "Midnight Charcoal Black", hex: "#2B282B" },
    { id: "warm-kraft", name: "Warm Earthy Kraft", hex: "#C8AD7F" }
  ],

  ribbonTypes: [
    { id: "satin-double", name: "Satin Double-Face (2.5 cm)", price: 8000 },
    { id: "organza-sheer", name: "Sheer Organza Shimmer (4 cm)", price: 10000 },
    { id: "rustic-jute", name: "Rustic Twine Jute", price: 5000 },
    { id: "velvet-luxe", name: "Luxe Velvet Ribbon (2 cm)", price: 14000 }
  ],

  greetingCards: [
    { id: "birthday", name: "Happy Birthday Gold Foil (+Rp 10.000)", price: 10000 },
    { id: "graduation", name: "Happy Graduation & Success (+Rp 10.000)", price: 10000 },
    { id: "anniversary", name: "Happy Anniversary (+Rp 10.000)", price: 10000 },
    { id: "congratulations", name: "Congratulations on Your Day (+Rp 10.000)", price: 10000 },
    { id: "blank", name: "Kartu Polos FLORE (Gratis)", price: 0 },
    { id: "none", name: "Tanpa Kartu Ucapan", price: 0 }
  ]
};

let flowerRowCounter = 1;

// State konfigurasi multi-flower buket kustom saat ini
const currentCustomBouquet = {
  selectedFlowers: [
    {
      uid: "flw-row-1",
      flowerId: "rose",
      gradeId: "grade-a",
      color: "Merah Merona",
      stems: 6
    }
  ],
  wrappingTypeId: "korean-matte",
  wrappingColorId: "dusty-rose",
  ribbonTypeId: "satin-double",
  greetingCardId: "birthday",
  cardMessage: "Selamat ulang tahun! Semoga hari-harimu selalu mekar seindah bunga ini."
};

// Hitung biaya aransemen berdasarkan total tangkai seluruh bunga
function getCraftFeeByTotalStems(totalStems) {
  if (totalStems <= 0) return 0;
  if (totalStems <= 5) return 25000;
  if (totalStems <= 10) return 35000;
  if (totalStems <= 18) return 45000;
  if (totalStems <= 25) return 55000;
  return 70000;
}

// Hitung harga satu baris bunga berdasarkan grade & jumlah tangkai
function calculateFlowerLineBreakdown(item) {
  const flower = CUSTOM_BOUQUET_OPTIONS.flowers.find(f => f.id === item.flowerId) || CUSTOM_BOUQUET_OPTIONS.flowers[0];
  const grade = CUSTOM_BOUQUET_OPTIONS.grades.find(g => g.id === item.gradeId) || CUSTOM_BOUQUET_OPTIONS.grades[0];
  const stems = Math.max(1, parseInt(item.stems, 10) || 1);
  const unitStemPrice = Math.round(flower.pricePerStem * grade.priceMultiplier);
  const lineTotal = unitStemPrice * stems;

  return {
    uid: item.uid,
    flower,
    grade,
    color: item.color || flower.colors[0],
    stems,
    unitStemPrice,
    lineTotal
  };
}

// Hitung total estimasi harga buket kustom (Multi-Flower)
function calculateCustomBouquetPrice() {
  const flowerDetails = currentCustomBouquet.selectedFlowers.map(item => calculateFlowerLineBreakdown(item));
  const flowerCost = flowerDetails.reduce((sum, item) => sum + item.lineTotal, 0);
  const totalStems = flowerDetails.reduce((sum, item) => sum + item.stems, 0);
  const craftFee = getCraftFeeByTotalStems(totalStems);

  const wrapping = CUSTOM_BOUQUET_OPTIONS.wrappingTypes.find(w => w.id === currentCustomBouquet.wrappingTypeId) || CUSTOM_BOUQUET_OPTIONS.wrappingTypes[0];
  const wrapColor = CUSTOM_BOUQUET_OPTIONS.wrappingColors.find(c => c.id === currentCustomBouquet.wrappingColorId) || CUSTOM_BOUQUET_OPTIONS.wrappingColors[0];
  const ribbon = CUSTOM_BOUQUET_OPTIONS.ribbonTypes.find(r => r.id === currentCustomBouquet.ribbonTypeId) || CUSTOM_BOUQUET_OPTIONS.ribbonTypes[0];
  const card = CUSTOM_BOUQUET_OPTIONS.greetingCards.find(c => c.id === currentCustomBouquet.greetingCardId) || CUSTOM_BOUQUET_OPTIONS.greetingCards[0];

  const wrapCost = flowerDetails.length > 0 ? wrapping.price : 0;
  const ribbonCost = flowerDetails.length > 0 ? ribbon.price : 0;
  const cardCost = flowerDetails.length > 0 ? card.price : 0;

  const total = flowerCost + craftFee + wrapCost + ribbonCost + cardCost;

  return {
    flowerDetails,
    totalStems,
    flowerCost,
    craftFee,
    wrapCost,
    ribbonCost,
    cardCost,
    total,
    wrapping,
    wrapColor,
    ribbon,
    card
  };
}

// Tambah baris jenis bunga baru
function addFlowerSelection(defaultFlowerId = null) {
  flowerRowCounter++;
  let chosenId = defaultFlowerId;
  if (!chosenId) {
    // Pilih bunga berikutnya yang belum dipilih jika tersedia
    const usedIds = new Set(currentCustomBouquet.selectedFlowers.map(f => f.flowerId));
    const unused = CUSTOM_BOUQUET_OPTIONS.flowers.find(f => !usedIds.has(f.id));
    chosenId = unused ? unused.id : CUSTOM_BOUQUET_OPTIONS.flowers[0].id;
  }

  const flowerObj = CUSTOM_BOUQUET_OPTIONS.flowers.find(f => f.id === chosenId) || CUSTOM_BOUQUET_OPTIONS.flowers[0];

  currentCustomBouquet.selectedFlowers.push({
    uid: `flw-row-${flowerRowCounter}`,
    flowerId: flowerObj.id,
    gradeId: "grade-a",
    color: flowerObj.colors[0],
    stems: 3
  });

  renderCustomFlowerRows();
  updateCustomBouquetUI();
}

// Hapus baris jenis bunga secara terpisah
function removeFlowerSelection(uid) {
  currentCustomBouquet.selectedFlowers = currentCustomBouquet.selectedFlowers.filter(item => item.uid !== uid);
  renderCustomFlowerRows();
  updateCustomBouquetUI();
}

// Render daftar baris pilihan bunga (setiap jenis bunga punya kontrol grade, warna, jumlah tangkai & hapus)
function renderCustomFlowerRows() {
  const container = document.getElementById("custom-flower-rows-container");
  if (!container) return;

  if (currentCustomBouquet.selectedFlowers.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="padding: 2rem 1rem; margin: 0;">
        <p style="margin-bottom: 1rem;">Belum ada jenis bunga yang dipilih. Klik tombol <b>"Tambah Jenis Bunga"</b> di bawah untuk mulai merangkai.</p>
      </div>
    `;
    return;
  }

  let html = "";
  currentCustomBouquet.selectedFlowers.forEach((row, index) => {
    const breakdown = calculateFlowerLineBreakdown(row);
    const flowerOptionsHtml = CUSTOM_BOUQUET_OPTIONS.flowers.map(f =>
      `<option value="${f.id}" ${f.id === row.flowerId ? "selected" : ""}>${f.name} (${FLORE_CONFIG.formatRupiah(f.pricePerStem)}/tgk)</option>`
    ).join("");

    const gradeOptionsHtml = CUSTOM_BOUQUET_OPTIONS.grades.map(g =>
      `<option value="${g.id}" ${g.id === row.gradeId ? "selected" : ""}>${g.name}</option>`
    ).join("");

    const colorOptionsHtml = breakdown.flower.colors.map(col =>
      `<option value="${col}" ${col === breakdown.color ? "selected" : ""}>${col}</option>`
    ).join("");

    html += `
      <div class="custom-flower-row" data-uid="${row.uid}">
        <div class="custom-flower-row-header">
          <div class="custom-flower-row-title">
            <img src="${breakdown.flower.image}" alt="${breakdown.flower.name}" class="custom-flower-row-thumb" onerror="this.src='assets/images/placeholder.svg'">
            <div>
              <span>Bunga #${index + 1}: <strong>${breakdown.flower.name}</strong></span>
              <div style="font-size: 0.78rem; color: var(--color-dusty-rose-dark);">
                ${FLORE_CONFIG.formatRupiah(breakdown.unitStemPrice)} / tangkai (${breakdown.grade.name})
              </div>
            </div>
          </div>
          <button type="button" class="custom-flower-remove-btn" data-uid="${row.uid}" aria-label="Hapus ${breakdown.flower.name}">
            <i class="ri-delete-bin-line"></i> Hapus
          </button>
        </div>

        <div class="custom-flower-row-grid">
          <div>
            <label class="form-label" style="font-size: 0.8rem;">Jenis Bunga</label>
            <select class="form-control form-select row-flower-select" data-uid="${row.uid}" style="padding: 0.6rem 2rem 0.6rem 0.8rem; font-size: 0.88rem;">
              ${flowerOptionsHtml}
            </select>
          </div>

          <div>
            <label class="form-label" style="font-size: 0.8rem;">Grade Bunga</label>
            <select class="form-control form-select row-grade-select" data-uid="${row.uid}" style="padding: 0.6rem 2rem 0.6rem 0.8rem; font-size: 0.88rem;">
              ${gradeOptionsHtml}
            </select>
          </div>

          <div>
            <label class="form-label" style="font-size: 0.8rem;">Warna Bunga</label>
            <select class="form-control form-select row-color-select" data-uid="${row.uid}" style="padding: 0.6rem 2rem 0.6rem 0.8rem; font-size: 0.88rem;">
              ${colorOptionsHtml}
            </select>
          </div>

          <div>
            <label class="form-label" style="font-size: 0.8rem;">Jumlah Tangkai</label>
            <div class="quantity-control" style="width: 100%; justify-content: space-between;">
              <button type="button" class="qty-btn row-stem-minus" data-uid="${row.uid}" aria-label="Kurangi tangkai"><i class="ri-subtract-line"></i></button>
              <input type="number" class="qty-input row-stem-input" data-uid="${row.uid}" value="${breakdown.stems}" min="1" max="99" style="width: 44px;">
              <button type="button" class="qty-btn row-stem-plus" data-uid="${row.uid}" aria-label="Tambah tangkai"><i class="ri-add-line"></i></button>
            </div>
          </div>
        </div>

        <div class="custom-flower-row-footer">
          <span>${breakdown.stems} tangkai × ${FLORE_CONFIG.formatRupiah(breakdown.unitStemPrice)}</span>
          <strong>Subtotal Bunga #${index + 1}: ${FLORE_CONFIG.formatRupiah(breakdown.lineTotal)}</strong>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;

  // Bind events per row
  container.querySelectorAll(".row-flower-select").forEach(sel => {
    sel.addEventListener("change", () => {
      const uid = sel.getAttribute("data-uid");
      const item = currentCustomBouquet.selectedFlowers.find(f => f.uid === uid);
      if (item) {
        item.flowerId = sel.value;
        const flowerObj = CUSTOM_BOUQUET_OPTIONS.flowers.find(f => f.id === item.flowerId);
        if (flowerObj && flowerObj.colors.length > 0) {
          item.color = flowerObj.colors[0];
        }
        renderCustomFlowerRows();
        updateCustomBouquetUI();
      }
    });
  });

  container.querySelectorAll(".row-grade-select").forEach(sel => {
    sel.addEventListener("change", () => {
      const uid = sel.getAttribute("data-uid");
      const item = currentCustomBouquet.selectedFlowers.find(f => f.uid === uid);
      if (item) {
        item.gradeId = sel.value;
        renderCustomFlowerRows();
        updateCustomBouquetUI();
      }
    });
  });

  container.querySelectorAll(".row-color-select").forEach(sel => {
    sel.addEventListener("change", () => {
      const uid = sel.getAttribute("data-uid");
      const item = currentCustomBouquet.selectedFlowers.find(f => f.uid === uid);
      if (item) {
        item.color = sel.value;
        updateCustomBouquetUI();
      }
    });
  });

  container.querySelectorAll(".row-stem-minus").forEach(btn => {
    btn.addEventListener("click", () => {
      const uid = btn.getAttribute("data-uid");
      const item = currentCustomBouquet.selectedFlowers.find(f => f.uid === uid);
      if (item && item.stems > 1) {
        item.stems--;
        renderCustomFlowerRows();
        updateCustomBouquetUI();
      }
    });
  });

  container.querySelectorAll(".row-stem-plus").forEach(btn => {
    btn.addEventListener("click", () => {
      const uid = btn.getAttribute("data-uid");
      const item = currentCustomBouquet.selectedFlowers.find(f => f.uid === uid);
      if (item && item.stems < 99) {
        item.stems++;
        renderCustomFlowerRows();
        updateCustomBouquetUI();
      }
    });
  });

  container.querySelectorAll(".row-stem-input").forEach(inp => {
    inp.addEventListener("change", () => {
      const uid = inp.getAttribute("data-uid");
      const item = currentCustomBouquet.selectedFlowers.find(f => f.uid === uid);
      if (item) {
        let val = parseInt(inp.value, 10) || 1;
        val = Math.max(1, Math.min(99, val));
        item.stems = val;
        renderCustomFlowerRows();
        updateCustomBouquetUI();
      }
    });
  });

  container.querySelectorAll(".custom-flower-remove-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const uid = btn.getAttribute("data-uid");
      removeFlowerSelection(uid);
    });
  });
}

// Perbarui tampilan ringkasan komposisi buket dan kalkulator harga di DOM
function updateCustomBouquetUI() {
  const breakdown = calculateCustomBouquetPrice();

  const priceDisplay = document.getElementById("custom-total-price");
  if (priceDisplay) {
    priceDisplay.textContent = FLORE_CONFIG.formatRupiah(breakdown.total);
  }

  // Update daftar komposisi bunga di ringkasan
  const compositionList = document.getElementById("summary-flowers-composition");
  if (compositionList) {
    if (breakdown.flowerDetails.length === 0) {
      compositionList.innerHTML = `<div style="font-size: 0.85rem; color: var(--color-danger);">Belum ada bunga dipilih</div>`;
    } else {
      compositionList.innerHTML = breakdown.flowerDetails.map((fd, idx) => `
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 0.6rem; font-size: 0.84rem; padding: 0.45rem 0; border-bottom: 1px dashed var(--border-light);">
          <div>
            <strong>${idx + 1}. ${fd.flower.name}</strong>
            <div style="font-size: 0.76rem; color: var(--color-charcoal-muted);">
              ${fd.grade.name} • ${fd.color} • ${fd.stems} tangkai
            </div>
          </div>
          <strong style="white-space: nowrap;">${FLORE_CONFIG.formatRupiah(fd.lineTotal)}</strong>
        </div>
      `).join("");
    }
  }

  const summaryStems = document.getElementById("summary-total-stems");
  if (summaryStems) {
    summaryStems.textContent = `${breakdown.flowerDetails.length} Jenis Bunga (${breakdown.totalStems} Tangkai)`;
  }

  const summaryCraftFee = document.getElementById("summary-craft-fee");
  if (summaryCraftFee) {
    summaryCraftFee.textContent = FLORE_CONFIG.formatRupiah(breakdown.craftFee);
  }

  const summaryWrap = document.getElementById("summary-wrapping");
  if (summaryWrap) {
    summaryWrap.textContent = `${breakdown.wrapping.name} (${breakdown.wrapColor.name}) — ${FLORE_CONFIG.formatRupiah(breakdown.wrapCost)}`;
  }

  const summaryRibbon = document.getElementById("summary-ribbon");
  if (summaryRibbon) {
    summaryRibbon.textContent = `${breakdown.ribbon.name} — ${FLORE_CONFIG.formatRupiah(breakdown.ribbonCost)}`;
  }

  const summaryCard = document.getElementById("summary-card");
  if (summaryCard) {
    summaryCard.textContent = `${breakdown.card.name}`;
  }

  const previewImage = document.getElementById("custom-preview-image");
  if (previewImage && breakdown.flowerDetails.length > 0) {
    previewImage.src = breakdown.flowerDetails[0].flower.image;
  }

  const previewCardMsg = document.getElementById("preview-card-message");
  if (previewCardMsg) {
    previewCardMsg.textContent = currentCustomBouquet.cardMessage || "(Pesan kartu ucapan belum diisi)";
  }
}

// Inisialisasi Event Handlers di Halaman custom-bouquet.html
function initCustomBouquetBuilder() {
  // Render baris bunga awal
  renderCustomFlowerRows();

  // Tombol "Tambah Jenis Bunga"
  const addRowBtn = document.getElementById("btn-add-flower-row");
  if (addRowBtn) {
    addRowBtn.addEventListener("click", () => {
      addFlowerSelection();
    });
  }

  // Quick-add flower cards (klik kartu bunga langsung menambahkan bunga tersebut ke daftar)
  document.querySelectorAll(".flower-pick-card").forEach(card => {
    card.addEventListener("click", () => {
      const fId = card.getAttribute("data-id");
      if (fId) {
        addFlowerSelection(fId);
        FLORE_UI.showToast(`Jenis bunga ditambahkan ke komposisi buket.`, "success", 2000);
      }
    });
  });

  // Selector Wrapping Type
  const wrapTypeBtns = document.querySelectorAll(".wrap-type-btn");
  wrapTypeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      wrapTypeBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentCustomBouquet.wrappingTypeId = btn.getAttribute("data-id");
      updateCustomBouquetUI();
    });
  });

  // Selector Wrapping Color
  const wrapColorBtns = document.querySelectorAll(".wrap-color-btn");
  wrapColorBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      wrapColorBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentCustomBouquet.wrappingColorId = btn.getAttribute("data-id");
      updateCustomBouquetUI();
    });
  });

  // Selector Ribbon Type
  const ribbonBtns = document.querySelectorAll(".ribbon-type-btn");
  ribbonBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      ribbonBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentCustomBouquet.ribbonTypeId = btn.getAttribute("data-id");
      updateCustomBouquetUI();
    });
  });

  // Selector Greeting Card
  const cardSelect = document.getElementById("custom-card-select");
  if (cardSelect) {
    cardSelect.addEventListener("change", () => {
      currentCustomBouquet.greetingCardId = cardSelect.value;
      updateCustomBouquetUI();
    });
  }

  // Custom Message Textarea
  const messageInput = document.getElementById("custom-card-message");
  if (messageInput) {
    messageInput.addEventListener("input", () => {
      currentCustomBouquet.cardMessage = messageInput.value.trim();
      updateCustomBouquetUI();
    });
  }

  function buildCustomPayload() {
    const breakdown = calculateCustomBouquetPrice();
    if (breakdown.flowerDetails.length === 0) {
      FLORE_UI.showToast("Pilih minimal 1 jenis bunga untuk merangkai buket.", "warning");
      return null;
    }

    const flowersSummary = breakdown.flowerDetails.map(fd => ({
      flowerId: fd.flower.id,
      flowerName: fd.flower.name,
      gradeId: fd.grade.id,
      gradeName: fd.grade.name,
      color: fd.color,
      stems: fd.stems,
      unitStemPrice: fd.unitStemPrice,
      lineTotal: fd.lineTotal
    }));

    return {
      isMultiFlower: true,
      title: `Custom Bouquet (${flowersSummary.length} Jenis Bunga, ${breakdown.totalStems} Tangkai)`,
      flowers: flowersSummary,
      totalStems: breakdown.totalStems,
      craftFee: breakdown.craftFee,
      wrappingType: breakdown.wrapping.name,
      wrappingPrice: breakdown.wrapCost,
      wrappingColor: breakdown.wrapColor.name,
      ribbonType: breakdown.ribbon.name,
      ribbonPrice: breakdown.ribbonCost,
      greetingCard: breakdown.card.name,
      cardPrice: breakdown.cardCost,
      cardMessage: currentCustomBouquet.cardMessage || "-",
      calculatedPrice: breakdown.total,
      previewImage: breakdown.flowerDetails[0].flower.image
    };
  }

  // Tombol Add to Cart Custom Bouquet
  const addToCartBtn = document.getElementById("add-custom-bouquet-to-cart");
  if (addToCartBtn) {
    addToCartBtn.addEventListener("click", () => {
      const payload = buildCustomPayload();
      if (!payload) return;
      FLORE_CART.addToCart(null, 1, {}, payload);
      setTimeout(() => {
        window.location.href = "cart.html";
      }, 700);
    });
  }

  // Tombol Checkout Langsung
  const checkoutNowBtn = document.getElementById("checkout-custom-bouquet-now");
  if (checkoutNowBtn) {
    checkoutNowBtn.addEventListener("click", () => {
      const payload = buildCustomPayload();
      if (!payload) return;
      FLORE_CART.addToCart(null, 1, {}, payload);
      setTimeout(() => {
        window.location.href = "checkout.html";
      }, 500);
    });
  }

  // Tampilkan kalkulasi awal
  updateCustomBouquetUI();
}

// Inisialisasi saat di halaman custom bouquet
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("custom-bouquet-builder")) {
    initCustomBouquetBuilder();
  }
});

if (typeof window !== "undefined") {
  window.CUSTOM_BOUQUET_OPTIONS = CUSTOM_BOUQUET_OPTIONS;
  window.calculateCustomBouquetPrice = calculateCustomBouquetPrice;
}
