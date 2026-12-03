/**
 * FLORE - Fresh Flower Market & Home Decor
 * Main Application Logic (main.js)
 * 
 * Mengelola navigasi mobile drawer, pencarian modal live,
 * sticky header, back to top, tombol WhatsApp melayang,
 * penanganan fallback gambar, dan interaksi UI umum.
 */

document.addEventListener("DOMContentLoaded", () => {
  // Inisialisasi komponen umum
  initStickyHeader();
  initMobileDrawer();
  initSearchModal();
  initWishlistModal();
  initBackToTop();
  initFloatingWhatsApp();
  initNewsletter();
  initImageFallbacks();
  highlightActiveNavLink();
});

// ==========================================
// 1. STICKY HEADER
// ==========================================
function initStickyHeader() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }, { passive: true });
}

// ==========================================
// 2. MOBILE DRAWER NAVIGATION
// ==========================================
function initMobileDrawer() {
  const toggleBtn = document.querySelector(".mobile-menu-toggle");
  const backdrop = document.querySelector(".mobile-nav-backdrop");
  const closeBtn = document.querySelector(".mobile-nav-close");

  if (!toggleBtn || !backdrop) return;

  function openDrawer() {
    backdrop.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    backdrop.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  toggleBtn.addEventListener("click", openDrawer);
  if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeDrawer();
  });
}

// ==========================================
// 3. SEARCH MODAL & LIVE SEARCH
// ==========================================
function initSearchModal() {
  const openBtns = document.querySelectorAll(".header-search-trigger");
  const modal = document.querySelector(".search-modal-backdrop");
  if (!modal) return;

  const closeBtn = modal.querySelector(".search-modal-close-btn");
  const input = modal.querySelector(".search-live-input");
  const resultsContainer = modal.querySelector(".search-results-container");

  function openModal() {
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    if (input) {
      setTimeout(() => input.focus(), 150);
    }
  }

  function closeModal() {
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
    if (input) input.value = "";
    if (resultsContainer) resultsContainer.innerHTML = "<p class='text-center text-muted' style='padding: 2rem 0;'>Ketik nama bunga atau kata kunci untuk mulai mencari...</p>";
  }

  openBtns.forEach(btn => btn.addEventListener("click", (e) => {
    e.preventDefault();
    openModal();
  }));

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  // ESC key to close
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });

  // Live Search Typing
  if (input && resultsContainer) {
    let debounceTimer;
    input.addEventListener("input", () => {
      clearTimeout(debounceTimer);
      const query = input.value.trim();

      if (query.length < 2) {
        resultsContainer.innerHTML = "<p class='text-center text-muted' style='padding: 2rem 0;'>Ketik minimal 2 karakter...</p>";
        return;
      }

      debounceTimer = setTimeout(() => {
        const matches = FLORE_DB.search(query).slice(0, 6);
        if (matches.length === 0) {
          resultsContainer.innerHTML = `
            <div class="empty-state" style="padding: 2rem 1rem;">
              <i class="ri-search-line empty-state-icon" style="font-size: 2rem; width: 50px; height: 50px;"></i>
              <h4>Tidak ada hasil</h4>
              <p>Tidak ditemukan produk dengan kata kunci "<b>${query}</b>"</p>
            </div>
          `;
          return;
        }

        let html = "<div style='display: flex; flex-direction: column; gap: 0.6rem;'>";
        matches.forEach(prod => {
          html += `
            <a href="product-detail.html?id=${prod.id}" class="search-result-item">
              <img src="${prod.image}" alt="${prod.name}" class="search-result-thumb" onerror="this.src='assets/images/placeholder.svg'">
              <div style="flex: 1;">
                <div class="search-result-title">${prod.name}</div>
                <div style="font-size: 0.78rem; color: var(--color-charcoal-muted);">${prod.categoryName}</div>
              </div>
              <div class="search-result-price">${FLORE_CONFIG.formatRupiah(prod.basePrice)}</div>
            </a>
          `;
        });
        html += `
          <div style="text-align: center; margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border-light);">
            <a href="shop.html?search=${encodeURIComponent(query)}" class="btn btn-outline btn-sm">Lihat Semua Hasil (${matches.length})</a>
          </div>
        </div>`;
        resultsContainer.innerHTML = html;
      }, 250);
    });
  }
}

// ==========================================
// 3B. WISHLIST MODAL & FAVORITES VIEWER
// ==========================================
function initWishlistModal() {
  let modal = document.getElementById("flore-wishlist-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "flore-wishlist-modal";
    modal.className = "wishlist-modal-backdrop";
    modal.innerHTML = `
      <div class="wishlist-modal-box">
        <div class="wishlist-modal-header">
          <div style="display: flex; align-items: center; gap: 0.6rem;">
            <i class="ri-heart-fill" style="color: #E63946; font-size: 1.3rem;"></i>
            <h3 style="margin: 0; font-size: 1.25rem;">Wishlist Favorit Anda</h3>
          </div>
          <button type="button" class="wishlist-modal-close-btn" aria-label="Tutup Wishlist" style="font-size: 1.5rem; color: var(--color-charcoal);">
            <i class="ri-close-line"></i>
          </button>
        </div>
        <div class="wishlist-modal-body" id="wishlist-modal-body"></div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  function renderWishlistModalContent() {
    const body = document.getElementById("wishlist-modal-body");
    if (!body) return;

    const ids = FLORE_WISHLIST.getWishlist();
    if (!ids || ids.length === 0) {
      body.innerHTML = `
        <div class="empty-state" style="padding: 2.5rem 1rem; margin: 0;">
          <div class="empty-state-icon" style="width: 60px; height: 60px; font-size: 1.8rem;"><i class="ri-heart-line"></i></div>
          <h4>Wishlist Masih Kosong</h4>
          <p style="font-size: 0.9rem;">Simpan bunga, buket, atau vas favorit Anda dengan menekan ikon hati pada produk.</p>
          <a href="shop.html" class="btn btn-primary btn-sm">Jelajahi Katalog</a>
        </div>
      `;
      return;
    }

    let html = "";
    ids.forEach(id => {
      const p = FLORE_DB.getById(id);
      if (!p) return;
      const inStock = p.inStock !== false;
      html += `
        <div class="wishlist-item-row">
          <img src="${p.image}" alt="${p.name}" class="wishlist-item-thumb" onerror="this.src='assets/images/placeholder.svg'">
          <div style="flex: 1; min-width: 0;">
            <a href="product-detail.html?id=${p.id}" style="font-weight: 600; font-size: 0.95rem; display: block;">${p.name}</a>
            <div style="font-size: 0.78rem; color: var(--color-charcoal-muted);">${p.categoryName} • ${inStock ? 'In Stock' : 'Out of Stock'}</div>
            <div style="font-weight: 700; font-size: 0.9rem; color: var(--color-dusty-rose-dark); margin-top: 2px;">${FLORE_CONFIG.formatRupiah(p.basePrice)}</div>
          </div>
          <div style="display: flex; gap: 0.4rem; align-items: center;">
            <button type="button" class="btn btn-primary btn-sm wishlist-add-cart-btn" data-id="${p.id}" ${inStock ? '' : 'disabled'}>
              <i class="ri-shopping-bag-line"></i> ${inStock ? '+Keranjang' : 'Habis'}
            </button>
            <button type="button" class="btn btn-outline btn-sm wishlist-remove-item-btn" data-id="${p.id}" aria-label="Hapus dari Wishlist" style="padding: 0.45rem 0.65rem;">
              <i class="ri-delete-bin-line"></i>
            </button>
          </div>
        </div>
      `;
    });
    body.innerHTML = html;

    body.querySelectorAll(".wishlist-add-cart-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        const prod = FLORE_DB.getById(id);
        if (!prod || prod.inStock === false) return;
        const defaultVariations = {};
        if (prod.variations) {
          prod.variations.forEach(vg => {
            if (vg.options && vg.options.length > 0) {
              defaultVariations[vg.id] = vg.options[0].id;
            }
          });
        }
        FLORE_CART.addToCart(prod.id, 1, defaultVariations);
      });
    });

    body.querySelectorAll(".wishlist-remove-item-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        FLORE_WISHLIST.toggleWishlist(id);
        renderWishlistModalContent();
        // Sync card heart buttons on current page
        document.querySelectorAll(`.product-card-wishlist-btn[data-id="${id}"]`).forEach(cardBtn => {
          cardBtn.classList.remove("active");
          const icon = cardBtn.querySelector("i");
          if (icon) icon.className = "ri-heart-line";
        });
      });
    });
  }

  function openWishlistModal() {
    renderWishlistModalContent();
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeWishlistModal() {
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest(".header-wishlist-trigger");
    if (trigger) {
      e.preventDefault();
      openWishlistModal();
    }
  });

  modal.querySelector(".wishlist-modal-close-btn")?.addEventListener("click", closeWishlistModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeWishlistModal();
  });

  window.addEventListener("flore:wishlist-updated", () => {
    if (modal.classList.contains("is-open")) {
      renderWishlistModalContent();
    }
  });
}

// ==========================================
// 4. BACK TO TOP BUTTON
// ==========================================
function initBackToTop() {
  const btn = document.querySelector(".back-to-top-btn");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
      btn.classList.add("is-visible");
    } else {
      btn.classList.remove("is-visible");
    }
  }, { passive: true });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ==========================================
// 5. FLOATING WHATSAPP BUTTON
// ==========================================
function initFloatingWhatsApp() {
  const btn = document.querySelector(".floating-whatsapp-btn");
  if (!btn) return;

  const adminPhone = FLORE_CONFIG.whatsapp.adminNumber;
  const greeting = encodeURIComponent(FLORE_CONFIG.whatsapp.defaultGreeting);
  const waUrl = `https://wa.me/${adminPhone}?text=${greeting}`;

  btn.setAttribute("href", waUrl);
  btn.setAttribute("target", "_blank");
  btn.setAttribute("rel", "noopener noreferrer");
}

// ==========================================
// 6. NEWSLETTER SUBSCRIPTION (Simulasi)
// ==========================================
function initNewsletter() {
  const form = document.querySelector(".newsletter-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = form.querySelector(".newsletter-input");
    const email = input ? input.value.trim() : "";

    if (!email || !email.includes("@")) {
      FLORE_UI.showToast("Silakan masukkan alamat email yang valid.", "warning");
      return;
    }

    FLORE_UI.showToast("Terima kasih! Anda telah terdaftar untuk menerima inspirasi bunga & promo spesial FLORE.", "success");
    if (input) input.value = "";
  });
}

// ==========================================
// 7. IMAGE FALLBACKS
// ==========================================
function initImageFallbacks() {
  document.querySelectorAll("img").forEach(img => {
    img.addEventListener("error", function () {
      this.src = "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80";
    });
  });
}

// ==========================================
// 8. ACTIVE NAV LINK HIGHLIGHT
// ==========================================
function highlightActiveNavLink() {
  const currentPath = window.location.pathname;
  const page = currentPath.split("/").pop() || "index.html";

  document.querySelectorAll(".nav-link, .mobile-nav-link").forEach(link => {
    const href = link.getAttribute("href");
    if (href === page || (page === "" && href === "index.html")) {
      link.classList.add("active");
    }
  });
}

// ==========================================
// 9. RENDER PRODUCT CARD HTML GENERATOR
// ==========================================
function renderProductCard(product) {
  const isWish = FLORE_WISHLIST.isInWishlist(product.id);
  const formattedPrice = FLORE_CONFIG.formatRupiah(product.basePrice);
  const formattedOriginal = product.originalPrice ? FLORE_CONFIG.formatRupiah(product.originalPrice) : null;
  const isInStock = product.inStock !== false;

  let badgeHtml = "";
  if (product.badge) {
    let badgeClass = "badge-bestseller";
    const lowerBadge = product.badge.toLowerCase();
    if (lowerBadge.includes("new")) badgeClass = "badge-new";
    else if (lowerBadge.includes("sig")) badgeClass = "badge-signature";
    else if (lowerBadge.includes("sale")) badgeClass = "badge-sale";
    badgeHtml += `<span class="badge ${badgeClass}">${product.badge}</span>`;
  } else if (product.originalPrice && product.originalPrice > product.basePrice) {
    badgeHtml += `<span class="badge badge-sale">Sale</span>`;
  }

  if (!isInStock) {
    badgeHtml += `<span class="badge badge-outofstock">Out of Stock</span>`;
  }

  return `
    <article class="product-card" data-id="${product.id}" data-category="${product.category}">
      <div class="product-card-image-wrap">
        <a href="product-detail.html?id=${product.id}">
          <img src="${product.image}" alt="${product.name}" class="product-card-image" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80'">
        </a>
        <div class="product-card-badges">
          ${badgeHtml}
        </div>
        <button type="button" class="product-card-wishlist-btn ${isWish ? 'active' : ''}" data-id="${product.id}" aria-label="Simpan ke favorit">
          <i class="${isWish ? 'ri-heart-fill' : 'ri-heart-line'}"></i>
        </button>
        <div class="product-card-quick-actions">
          <a href="product-detail.html?id=${product.id}" class="btn btn-dark btn-sm">Lihat Detail</a>
          <button type="button" class="btn btn-primary btn-sm quick-add-to-cart-btn" data-id="${product.id}" ${isInStock ? '' : 'disabled'}>
            <i class="ri-shopping-bag-line"></i> ${isInStock ? '+Keranjang' : 'Habis'}
          </button>
        </div>
      </div>
      <div class="product-card-body">
        <div class="product-card-category">${product.categoryName}</div>
        <h3 class="product-card-title">
          <a href="product-detail.html?id=${product.id}">${product.name}</a>
        </h3>
        <div class="product-card-rating">
          <i class="ri-star-fill"></i>
          <span style="font-weight: 600; color: var(--color-charcoal);">${product.rating.toFixed(1)}</span>
          <span class="rating-count">(${product.reviewsCount})</span>
        </div>
        <div class="product-card-price-row">
          <span class="product-price-current">${formattedPrice}</span>
          ${formattedOriginal ? `<span class="product-price-original">${formattedOriginal}</span>` : ''}
        </div>
        <div class="product-card-footer">
          <a href="product-detail.html?id=${product.id}" class="btn btn-outline btn-sm">Pilih Variasi</a>
          <button type="button" class="btn btn-primary btn-sm quick-add-to-cart-btn" data-id="${product.id}" ${isInStock ? '' : 'disabled'}>
            <i class="ri-shopping-cart-2-line"></i> ${isInStock ? 'Beli' : 'Stok Habis'}
          </button>
        </div>
      </div>
    </article>
  `;
}

// Pasang event listener delegation untuk tombol Wishlist dan Quick Add di seluruh halaman
document.addEventListener("click", (e) => {
  // Wishlist toggle
  const wishBtn = e.target.closest(".product-card-wishlist-btn");
  if (wishBtn) {
    e.preventDefault();
    const id = wishBtn.getAttribute("data-id");
    if (id) {
      const added = FLORE_WISHLIST.toggleWishlist(id);
      wishBtn.classList.toggle("active", added);
      const icon = wishBtn.querySelector("i");
      if (icon) {
        icon.className = added ? "ri-heart-fill" : "ri-heart-line";
      }
    }
    return;
  }

  // Quick Add to Cart button (menggunakan variasi default opsi pertama)
  const quickAddBtn = e.target.closest(".quick-add-to-cart-btn");
  if (quickAddBtn) {
    e.preventDefault();
    const id = quickAddBtn.getAttribute("data-id");
    const product = FLORE_DB.getById(id);
    if (!product) return;
    if (product.inStock === false) {
      FLORE_UI.showToast(`Maaf, stok <b>${product.name}</b> sedang habis.`, "warning");
      return;
    }

    // Jika produk memiliki variasi, pilih opsi pertama sebagai default
    const defaultVariations = {};
    if (product.variations && product.variations.length > 0) {
      product.variations.forEach(vg => {
        if (vg.options && vg.options.length > 0) {
          defaultVariations[vg.id] = vg.options[0].id;
        }
      });
    }

    FLORE_CART.addToCart(product.id, 1, defaultVariations);
    return;
  }
});

// Global export
if (typeof window !== "undefined") {
  window.renderProductCard = renderProductCard;
}
