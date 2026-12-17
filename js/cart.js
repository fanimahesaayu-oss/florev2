/**
 * FLORE - Florist & Home Decor
 * Cart & Wishlist Management via LocalStorage
 * 
 * Mengelola keranjang belanja dan wishlist secara reaktif di browser,
 * mendukung variasi dinamis, custom bouquet, kalkulasi subtotal,
 * update badge di header, serta notifikasi toast.
 */

const FLORE_STORAGE_KEYS = {
  CART: "flore_cart_items",
  WISHLIST: "flore_wishlist_items",
  CHECKOUT_DATA: "flore_checkout_temp"
};

const FLORE_CART = {
  // Ambil semua item di keranjang
  getCart: function () {
    try {
      const data = localStorage.getItem(FLORE_STORAGE_KEYS.CART);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error("Gagal membaca LocalStorage cart:", e);
      return [];
    }
  },

  // Simpan data keranjang
  saveCart: function (cart) {
    try {
      localStorage.setItem(FLORE_STORAGE_KEYS.CART, JSON.stringify(cart));
      this.updateBadges();
      // Dispatch custom event agar halaman lain dapat bereaksi jika diperlukan
      window.dispatchEvent(new CustomEvent("flore:cart-updated", { detail: { cart } }));
    } catch (e) {
      console.error("Gagal menyimpan ke LocalStorage:", e);
    }
  },

  // Generate ID unik untuk item di keranjang (membedakan produk yang sama dengan variasi berbeda)
  generateCartItemId: function (productId, selectedVariations = {}, customData = null) {
    if (customData) {
      return `custom_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    }
    const varKey = Object.keys(selectedVariations).sort().map(k => `${k}:${selectedVariations[k]}`).join("|");
    return `${productId}_${varKey}`;
  },

  // Tambahkan produk ke keranjang
  addToCart: function (productId, quantity = 1, selectedVariations = {}, customData = null) {
    const product = typeof productId === "object" ? productId : FLORE_DB.getById(productId);
    
    // Khusus produk kustom (Custom Bouquet Studio)
    if (!product && customData) {
      const cart = this.getCart();
      const cartItemId = this.generateCartItemId("custom-bouquet", {}, customData);
      const cartItem = {
        cartItemId,
        productId: "custom-bouquet",
        name: customData.title || "Custom Bouquet Studio (Kreasi Sendiri)",
        category: "bouquets",
        categoryName: "Custom Bouquet",
        image: customData.previewImage || "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=800&q=80",
        unitPrice: customData.calculatedPrice || 150000,
        quantity: parseInt(quantity, 10) || 1,
        selectedVariations: {},
        customData: customData, // Detail lengkap: bunga, tangkai, wrapping, pita, kartu, ucapan
        createdAt: new Date().toISOString()
      };
      cartItem.subtotal = cartItem.unitPrice * cartItem.quantity;
      cart.push(cartItem);
      this.saveCart(cart);
      FLORE_UI.showToast(`Berhasil menambahkan <b>${cartItem.name}</b> ke keranjang!`, "success");
      return cartItem;
    }

    if (!product) {
      FLORE_UI.showToast("Produk tidak ditemukan.", "error");
      return null;
    }

    // Validasi wajib pilih seluruh variasi produk sebelum masuk keranjang
    if (product.variations && product.variations.length > 0) {
      const missingGroups = product.variations.filter(vGroup => {
        const chosenId = selectedVariations ? selectedVariations[vGroup.id] : null;
        return !chosenId || !vGroup.options.some(opt => opt.id === chosenId);
      });

      if (missingGroups.length > 0) {
        const missingNames = missingGroups.map(g => g.label).join(", ");
        FLORE_UI.showToast(`Harap pilih variasi wajib terlebih dahulu: <b>${missingNames}</b>.`, "warning");
        return null;
      }
    }

    const cart = this.getCart();
    const qty = parseInt(quantity, 10) || 1;
    const unitPrice = FLORE_DB.calculateVariationPrice(product, selectedVariations);
    const cartItemId = this.generateCartItemId(product.id, selectedVariations);

    // Format representasi teks variasi yang dipilih untuk ditampilkan di ringkasan
    const formattedVariations = {};
    if (product.variations && product.variations.length > 0) {
      product.variations.forEach(vGroup => {
        const selectedId = selectedVariations[vGroup.id];
        if (selectedId) {
          const optionObj = vGroup.options.find(opt => opt.id === selectedId);
          if (optionObj) {
            formattedVariations[vGroup.label] = optionObj.name;
          }
        }
      });
    }

    // Cek apakah item dengan variasi sama persis sudah ada di keranjang
    const existingIndex = cart.findIndex(item => item.cartItemId === cartItemId);
    let resultItem = null;

    if (existingIndex > -1) {
      cart[existingIndex].quantity += qty;
      cart[existingIndex].subtotal = cart[existingIndex].quantity * cart[existingIndex].unitPrice;
      resultItem = cart[existingIndex];
      FLORE_UI.showToast(`Jumlah <b>${product.name}</b> di keranjang ditambahkan (+${qty})`, "success");
    } else {
      const newItem = {
        cartItemId,
        productId: product.id,
        name: product.name,
        category: product.category,
        categoryName: product.categoryName,
        image: product.image,
        unitPrice: unitPrice,
        quantity: qty,
        selectedVariations: formattedVariations,
        rawVariations: selectedVariations,
        customData: null,
        createdAt: new Date().toISOString(),
        subtotal: unitPrice * qty
      };
      cart.push(newItem);
      resultItem = newItem;
      FLORE_UI.showToast(`<b>${product.name}</b> berhasil dimasukkan ke keranjang belanja!`, "success");
    }

    this.saveCart(cart);
    return resultItem;
  },

  // Perbarui jumlah produk di keranjang
  updateQuantity: function (cartItemId, newQty) {
    const qty = parseInt(newQty, 10);
    const cart = this.getCart();
    const itemIndex = cart.findIndex(item => item.cartItemId === cartItemId);

    if (itemIndex === -1) return false;

    if (qty <= 0) {
      return this.removeFromCart(cartItemId);
    }

    cart[itemIndex].quantity = qty;
    cart[itemIndex].subtotal = cart[itemIndex].quantity * cart[itemIndex].unitPrice;
    this.saveCart(cart);
    return true;
  },

  // Hapus item dari keranjang
  removeFromCart: function (cartItemId) {
    let cart = this.getCart();
    const item = cart.find(i => i.cartItemId === cartItemId);
    const itemName = item ? item.name : "Item";
    cart = cart.filter(i => i.cartItemId !== cartItemId);
    this.saveCart(cart);
    FLORE_UI.showToast(`<b>${itemName}</b> dihapus dari keranjang.`, "info");
    return true;
  },

  // Kosongkan keranjang
  clearCart: function () {
    this.saveCart([]);
    FLORE_UI.showToast("Keranjang belanja dikosongkan.", "info");
  },

  // Total kuantitas barang di keranjang
  getTotalCount: function () {
    const cart = this.getCart();
    return cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  },

  // Hitung kalkulasi total belanja (subtotal)
  getSubtotal: function () {
    const cart = this.getCart();
    return cart.reduce((sum, item) => sum + (item.subtotal || item.unitPrice * item.quantity), 0);
  },

  // Perbarui indikator angka (badge) di navbar
  updateBadges: function () {
    const totalCount = this.getTotalCount();
    const badges = document.querySelectorAll(".cart-count-badge");
    badges.forEach(badge => {
      badge.textContent = totalCount;
      if (totalCount > 0) {
        badge.classList.remove("hidden");
        badge.style.display = "inline-flex";
      } else {
        badge.classList.add("hidden");
        badge.style.display = "none";
      }
    });

    const wishlistCount = FLORE_WISHLIST.getCount();
    const wishBadges = document.querySelectorAll(".wishlist-count-badge");
    wishBadges.forEach(badge => {
      badge.textContent = wishlistCount;
      if (wishlistCount > 0) {
        badge.classList.remove("hidden");
        badge.style.display = "inline-flex";
      } else {
        badge.classList.add("hidden");
        badge.style.display = "none";
      }
    });
  }
};

// ==========================================
// WISHLIST MANAGEMENT
// ==========================================

const FLORE_WISHLIST = {
  getWishlist: function () {
    try {
      const data = localStorage.getItem(FLORE_STORAGE_KEYS.WISHLIST);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  },

  saveWishlist: function (wishlist) {
    try {
      localStorage.setItem(FLORE_STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
      FLORE_CART.updateBadges();
      window.dispatchEvent(new CustomEvent("flore:wishlist-updated", { detail: { wishlist } }));
    } catch (e) {}
  },

  isInWishlist: function (productId) {
    const wishlist = this.getWishlist();
    return wishlist.includes(productId);
  },

  toggleWishlist: function (productId) {
    let wishlist = this.getWishlist();
    const product = FLORE_DB.getById(productId);
    const prodName = product ? product.name : "Produk";

    if (wishlist.includes(productId)) {
      wishlist = wishlist.filter(id => id !== productId);
      this.saveWishlist(wishlist);
      FLORE_UI.showToast(`<b>${prodName}</b> dihapus dari Wishlist favorit.`, "info");
      return false; // Removed
    } else {
      wishlist.push(productId);
      this.saveWishlist(wishlist);
      FLORE_UI.showToast(`<b>${prodName}</b> disimpan ke Wishlist favorit!`, "success");
      return true; // Added
    }
  },

  getCount: function () {
    return this.getWishlist().length;
  }
};

// ==========================================
// TOAST NOTIFICATIONS & UI HELPERS
// ==========================================

const FLORE_UI = {
  // Menampilkan Toast Popup Elegan
  showToast: function (message, type = "success", duration = 3500) {
    let container = document.getElementById("flore-toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "flore-toast-container";
      container.className = "toast-container";
      document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `flore-toast toast-${type}`;

    let icon = "ri-checkbox-circle-fill";
    if (type === "error") icon = "ri-error-warning-fill";
    if (type === "info") icon = "ri-information-fill";
    if (type === "warning") icon = "ri-alert-fill";

    toast.innerHTML = `
      <div class="toast-icon"><i class="${icon}"></i></div>
      <div class="toast-content">${message}</div>
      <button type="button" class="toast-close" aria-label="Tutup"><i class="ri-close-line"></i></button>
    `;

    const closeBtn = toast.querySelector(".toast-close");
    closeBtn.addEventListener("click", () => {
      toast.classList.add("toast-hiding");
      setTimeout(() => toast.remove(), 300);
    });

    container.appendChild(toast);

    // Animasi masuk
    requestAnimationFrame(() => {
      toast.classList.add("toast-visible");
    });

    // Otomatis hilang
    setTimeout(() => {
      if (toast.parentElement) {
        toast.classList.add("toast-hiding");
        setTimeout(() => toast.remove(), 300);
      }
    }, duration);
  }
};

// Inisialisasi saat DOM ready
document.addEventListener("DOMContentLoaded", () => {
  FLORE_CART.updateBadges();
});

// Global export
if (typeof window !== "undefined") {
  window.FLORE_STORAGE_KEYS = FLORE_STORAGE_KEYS;
  window.FLORE_CART = FLORE_CART;
  window.FLORE_WISHLIST = FLORE_WISHLIST;
  window.FLORE_UI = FLORE_UI;
}
