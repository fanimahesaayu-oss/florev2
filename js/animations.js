/**
 * FLORE - Fresh Flower Market & Home Decor
 * Motion & Micro-Interactions Controller (animations.js)
 *
 * Manages:
 * - Graceful page fade transitions (safe with bfcache)
 * - Navbar scroll progress bar
 * - IntersectionObserver scroll reveals with smart staggering
 * - Dynamic content reveal support (Shop filter/sort, Home dynamic grids)
 * - Subtle button click ripple feedback
 * - Wishlist heart pop & Cart/Wishlist badge bump animations
 * - Delicate CSS floating petal decorations in selected editorial zones
 * - Full respect for prefers-reduced-motion: reduce
 */

(function () {
  "use strict";

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const supportsIO = typeof window !== "undefined" && "IntersectionObserver" in window;

  // Enable progressive motion styling only when JS is active & motion is allowed
  if (!prefersReducedMotion && supportsIO) {
    document.documentElement.classList.add("flore-motion-ready");
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (prefersReducedMotion) return;

    initPageTransitionVeil();
    initScrollProgressBar();
    initFloatingPetals();
    initScrollReveals();
    initDynamicCardObserver();
    initButtonRipples();
    initHeartAndBadgeFeedback();
  });

  // Ensure bfcache back/forward never leaves the exit veil opaque
  window.addEventListener("pageshow", () => {
    const veil = document.querySelector(".flore-page-veil");
    if (veil) {
      veil.classList.remove("is-leaving", "is-entering");
    }
  });

  // ==========================================
  // 1. SOFT PAGE TRANSITION VEIL
  // ==========================================
  function initPageTransitionVeil() {
    const veil = document.createElement("div");
    veil.className = "flore-page-veil is-entering";
    veil.setAttribute("aria-hidden", "true");
    document.body.appendChild(veil);

    // Release veil gently on first painted frame
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        veil.classList.remove("is-entering");
      });
    });

    // Intercept internal HTML page navigations for a silky exit fade
    document.addEventListener("click", (e) => {
      if (e.defaultPrevented) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const link = e.target.closest("a[href]");
      if (!link) return;

      const href = link.getAttribute("href");
      if (!href) return;

      // Skip special links, new tabs, downloads, hash-only, external URLs
      if (
        link.hasAttribute("download") ||
        link.getAttribute("target") === "_blank" ||
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("javascript:")
      ) {
        return;
      }

      let targetUrl;
      try {
        targetUrl = new URL(href, window.location.href);
      } catch (err) {
        return;
      }

      // Only transition same-origin page navigations
      if (targetUrl.origin !== window.location.origin) return;
      if (
        targetUrl.pathname === window.location.pathname &&
        targetUrl.search === window.location.search &&
        targetUrl.hash
      ) {
        return;
      }

      e.preventDefault();
      veil.classList.add("is-leaving");

      window.setTimeout(() => {
        window.location.href = targetUrl.href;
      }, 210);
    });
  }

  // ==========================================
  // 2. NAVBAR SCROLL PROGRESS INDICATOR
  // ==========================================
  function initScrollProgressBar() {
    const header = document.querySelector(".site-header");
    if (!header) return;

    const bar = document.createElement("div");
    bar.className = "flore-scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    header.appendChild(bar);

    let ticking = false;

    function updateProgress() {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      ticking = false;
    }

    window.addEventListener("scroll", () => {
      if (!ticking) {
        window.requestAnimationFrame(updateProgress);
        ticking = true;
      }
    }, { passive: true });

    window.addEventListener("resize", updateProgress, { passive: true });
    updateProgress();
  }

  // ==========================================
  // 3. DELICATE FLOWER / PETAL DECORATIONS
  // ==========================================
  function buildPetals(container, configs, contained) {
    if (!container || container.querySelector(".flore-petals-layer")) return;

    const layer = document.createElement("div");
    layer.className = contained
      ? "flore-petals-layer flore-petals-layer--contained"
      : "flore-petals-layer";
    layer.setAttribute("aria-hidden", "true");

    configs.forEach((cfg) => {
      const petal = document.createElement("span");
      petal.className = `flore-petal flore-petal--${cfg.tone || "rose"}`;
      petal.style.setProperty("--petal-x", cfg.x);
      petal.style.setProperty("--petal-size", `${cfg.size}px`);
      petal.style.setProperty("--petal-duration", `${cfg.duration}s`);
      petal.style.setProperty("--petal-delay", `${cfg.delay}s`);
      petal.style.setProperty("--petal-sway", `${cfg.sway}px`);
      petal.style.setProperty("--petal-opacity", String(cfg.opacity));
      layer.appendChild(petal);
    });

    container.insertBefore(layer, container.firstChild);
  }

  function initFloatingPetals() {
    // 1. Video heroes (Home & About Us) — gentle edge petals, zero obstruction
    document.querySelectorAll(".hero-video-section").forEach((hero) => {
      const isAbout = hero.classList.contains("hero-video-section--about");
      const configs = isAbout
        ? [
            { x: "8%",  size: 13, duration: 17, delay: -2,  sway: 26,  opacity: 0.48, tone: "blush" },
            { x: "22%", size: 11, duration: 20, delay: -9,  sway: -22, opacity: 0.40, tone: "rose" },
            { x: "44%", size: 10, duration: 19, delay: -5,  sway: 20,  opacity: 0.34, tone: "sage" },
            { x: "76%", size: 12, duration: 18, delay: -12, sway: -24, opacity: 0.32, tone: "blush" },
            { x: "91%", size: 13, duration: 21, delay: -4,  sway: -28, opacity: 0.38, tone: "rose" }
          ]
        : [
            { x: "52%", size: 13, duration: 18, delay: -3,  sway: 28,  opacity: 0.44, tone: "blush" },
            { x: "66%", size: 11, duration: 21, delay: -11, sway: -24, opacity: 0.42, tone: "rose" },
            { x: "78%", size: 14, duration: 16, delay: -6,  sway: 22,  opacity: 0.48, tone: "blush" },
            { x: "88%", size: 10, duration: 19, delay: -14, sway: -26, opacity: 0.38, tone: "sage" },
            { x: "94%", size: 12, duration: 22, delay: -1,  sway: -20, opacity: 0.40, tone: "rose" },
            { x: "12%", size: 10, duration: 23, delay: -8,  sway: 18,  opacity: 0.24, tone: "blush" }
          ];
      buildPetals(hero, configs, false);
    });

    // 2. Soft blush philosophy / CTA sections
    document.querySelectorAll(".section-bg-blush").forEach((sec) => {
      buildPetals(sec, [
        { x: "6%",  size: 12, duration: 16, delay: -2,  sway: 22,  opacity: 0.42, tone: "rose" },
        { x: "24%", size: 10, duration: 19, delay: -10, sway: -18, opacity: 0.32, tone: "sage" },
        { x: "74%", size: 11, duration: 17, delay: -5,  sway: 20,  opacity: 0.36, tone: "blush" },
        { x: "92%", size: 13, duration: 20, delay: -13, sway: -24, opacity: 0.40, tone: "rose" }
      ], true);
    });

    // 3. Newsletter box
    document.querySelectorAll(".newsletter-box").forEach((box) => {
      box.style.overflow = "hidden";
      buildPetals(box, [
        { x: "8%",  size: 11, duration: 15, delay: -3,  sway: 18,  opacity: 0.36, tone: "rose" },
        { x: "86%", size: 12, duration: 17, delay: -9,  sway: -20, opacity: 0.38, tone: "blush" },
        { x: "93%", size: 9,  duration: 18, delay: -1,  sway: -16, opacity: 0.30, tone: "sage" }
      ], true);
    });

    // 4. Promo banner on Home
    document.querySelectorAll(".promo-banner").forEach((banner) => {
      buildPetals(banner, [
        { x: "42%", size: 10, duration: 18, delay: -4,  sway: 18,  opacity: 0.22, tone: "blush" },
        { x: "70%", size: 12, duration: 20, delay: -11, sway: -22, opacity: 0.24, tone: "rose" },
        { x: "88%", size: 11, duration: 17, delay: -7,  sway: -18, opacity: 0.26, tone: "blush" }
      ], true);
    });

    // 5. Inner page headers
    document.querySelectorAll(".page-header").forEach((hdr) => {
      buildPetals(hdr, [
        { x: "9%",  size: 11, duration: 16, delay: -3,  sway: 18,  opacity: 0.36, tone: "blush" },
        { x: "20%", size: 9,  duration: 19, delay: -11, sway: -16, opacity: 0.28, tone: "sage" },
        { x: "82%", size: 11, duration: 17, delay: -6,  sway: -18, opacity: 0.36, tone: "rose" },
        { x: "92%", size: 10, duration: 20, delay: -13, sway: 16,  opacity: 0.30, tone: "blush" }
      ], true);
    });
  }

  // ==========================================
  // 4. SCROLL REVEAL ENGINE (IntersectionObserver)
  // ==========================================
  let revealObserver = null;

  function markRevealed(el) {
    el.classList.add("is-revealed");
    const delayStr = el.style.getPropertyValue("--flore-delay") || "0ms";
    const delayMs = parseInt(delayStr, 10) || 0;
    window.setTimeout(() => {
      el.classList.add("is-settled");
    }, delayMs + 750);
  }

  function isAboveOrInViewport(el) {
    const rect = el.getBoundingClientRect();
    const viewH = window.innerHeight || document.documentElement.clientHeight;
    return rect.top < viewH * 0.96 && rect.bottom > -40;
  }

  function initScrollReveals() {
    if (!supportsIO) return;

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            markRevealed(entry.target);
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.06,
        rootMargin: "0px 0px -36px 0px"
      }
    );

    const targets = [
      { selector: ".section-header", variant: "" },
      { selector: ".promo-banner", variant: "flore-reveal--scale" },
      { selector: ".newsletter-box", variant: "flore-reveal--scale" },
      { selector: ".about-img-frame", variant: "flore-reveal--left" },
      { selector: ".about-story-grid > div:last-child", variant: "flore-reveal--right" },
      { selector: ".vision-card", variant: "", stagger: true },
      { selector: ".value-card", variant: "", stagger: true },
      { selector: ".feature-box", variant: "", stagger: true },
      { selector: ".testimonial-card", variant: "", stagger: true },
      { selector: ".journal-card", variant: "", stagger: true },
      { selector: ".category-card", variant: "", stagger: true },
      { selector: ".product-card", variant: "", stagger: true },
      { selector: ".step-card", variant: "flore-reveal--soft", stagger: true },
      { selector: ".custom-preview-board", variant: "flore-reveal--soft" },
      { selector: ".detail-gallery-wrapper", variant: "flore-reveal--left" },
      { selector: ".detail-info-box", variant: "flore-reveal--right" },
      { selector: ".product-tabs-container", variant: "flore-reveal--soft" },
      { selector: ".cart-table-wrapper", variant: "flore-reveal--soft" },
      { selector: ".cart-summary-box", variant: "flore-reveal--soft" },
      { selector: ".checkout-form-card", variant: "flore-reveal--soft", stagger: true },
      { selector: ".checkout-sidebar-box", variant: "flore-reveal--soft" },
      { selector: ".confirmation-card", variant: "flore-reveal--scale" },
      { selector: ".contact-info-card", variant: "flore-reveal--soft", stagger: true },
      { selector: ".faq-item", variant: "flore-reveal--soft", stagger: true },
      { selector: ".shop-categories-bar", variant: "flore-reveal--soft" },
      { selector: ".shop-toolbar", variant: "flore-reveal--soft" },
      { selector: ".site-footer .footer-grid > div", variant: "flore-reveal--soft", stagger: true }
    ];

    targets.forEach(({ selector, variant, stagger }) => {
      const els = document.querySelectorAll(selector);
      els.forEach((el, idx) => {
        if (el.classList.contains("flore-reveal") || el.classList.contains("is-revealed")) return;
        // Skip elements already inside the hero (they have hero entrance animation)
        if (el.closest(".hero-video-section, .hero-section")) return;

        el.classList.add("flore-reveal");
        if (variant) el.classList.add(variant);

        if (stagger) {
          const step = idx % 4;
          el.style.setProperty("--flore-delay", `${step * 75}ms`);
        }

        if (isAboveOrInViewport(el)) {
          // Reveal smoothly on next frame without hiding above-the-fold content for long
          requestAnimationFrame(() => markRevealed(el));
        } else {
          revealObserver.observe(el);
        }
      });
    });

    // Safety net: after 1.6s, ensure anything still scrolled into view or stuck reveals cleanly
    window.addEventListener("scroll", () => {
      document.querySelectorAll(".flore-reveal:not(.is-revealed)").forEach((el) => {
        if (isAboveOrInViewport(el)) {
          markRevealed(el);
          if (revealObserver) revealObserver.unobserve(el);
        }
      });
    }, { passive: true });
  }

  // ==========================================
  // 5. DYNAMIC GRID OBSERVER (Shop / Home / Bouquets / Related)
  // ==========================================
  function initDynamicCardObserver() {
    const gridIds = [
      "home-categories-grid",
      "home-bestsellers-grid",
      "home-newarrivals-grid",
      "home-recommended-grid",
      "catalog-products-grid",
      "bouquets-catalog-grid",
      "detail-related-grid"
    ];

    gridIds.forEach((id) => {
      const grid = document.getElementById(id);
      if (!grid) return;

      const observer = new MutationObserver(() => {
        const cards = grid.querySelectorAll(".product-card, .category-card");
        cards.forEach((card, idx) => {
          if (card.dataset.floreAnimated) return;
          card.dataset.floreAnimated = "1";

          const step = Math.min(idx % 4, 3);
          card.style.setProperty("--flore-delay", `${step * 65}ms`);

          if (isAboveOrInViewport(card)) {
            card.classList.add("flore-card-enter");
          } else if (revealObserver) {
            card.classList.add("flore-reveal");
            revealObserver.observe(card);
          } else {
            card.classList.add("flore-card-enter");
          }
        });
      });

      observer.observe(grid, { childList: true });
    });
  }

  // ==========================================
  // 6. SUBTLE BUTTON CLICK RIPPLE
  // ==========================================
  function initButtonRipples() {
    const selector = ".btn, .shop-cat-pill, .variation-btn, .filter-toggle-btn";

    document.addEventListener("pointerdown", (e) => {
      const target = e.target.closest(selector);
      if (!target || target.disabled || target.hasAttribute("disabled")) return;

      const rect = target.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      // Ensure positioning context without altering layout
      const computedPos = window.getComputedStyle(target).position;
      if (computedPos === "static") {
        target.style.position = "relative";
      }
      const computedOverflow = window.getComputedStyle(target).overflow;
      if (computedOverflow !== "hidden") {
        target.style.overflow = "hidden";
      }

      const ink = document.createElement("span");
      ink.className = "flore-ripple";
      ink.style.width = `${size}px`;
      ink.style.height = `${size}px`;
      ink.style.left = `${x}px`;
      ink.style.top = `${y}px`;

      target.appendChild(ink);
      window.setTimeout(() => ink.remove(), 620);
    });
  }

  // ==========================================
  // 7. WISHLIST HEART POP & BADGE BUMP
  // ==========================================
  function triggerAnimClass(el, className, durationMs) {
    if (!el) return;
    el.classList.remove(className);
    // Force reflow so rapid repeated clicks retrigger cleanly
    void el.offsetWidth;
    el.classList.add(className);
    window.setTimeout(() => el.classList.remove(className), durationMs);
  }

  function initHeartAndBadgeFeedback() {
    document.addEventListener("click", (e) => {
      const wishBtn = e.target.closest(".product-card-wishlist-btn, #detail-wishlist-toggle-btn");
      if (wishBtn) {
        triggerAnimClass(wishBtn, "is-popping", 450);
      }
    });

    window.addEventListener("flore:cart-updated", () => {
      document.querySelectorAll(".cart-count-badge").forEach((badge) => {
        triggerAnimClass(badge, "is-bumped", 480);
      });
    });

    window.addEventListener("flore:wishlist-updated", () => {
      document.querySelectorAll(".wishlist-count-badge").forEach((badge) => {
        triggerAnimClass(badge, "is-bumped", 480);
      });
    });
  }
})();
