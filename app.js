/**
 * NeatDriveLab — Client-side interactivity
 * - Renders editorial guides & filterable curated finds from data/products.js
 * - Filters by interior zone, budget tier, and live search
 * - Preserves link.amazon / amzn.to short links verbatim (NEVER appends ?tag=)
 * - Only appends ?tag= on full amazon.com links when a real tag is configured
 * - Powers Quick View modal, inline guide cards, interactive checklists, FAQ & mobile nav
 */
(function () {
  const config = window.SITE_CONFIG || {};
  const products = window.PRODUCTS || [];
  const guides = window.GUIDES || [];

  // Relative prefix for pages inside /guides/
  const basePrefix = document.body.dataset.base || "";

  function resolvePath(relPath) {
    if (!relPath) return "";
    if (/^https?:\/\//i.test(relPath) || relPath.startsWith("/")) return relPath;
    return basePrefix + relPath;
  }

  function buildAffiliateUrl(rawUrl) {
    if (!rawUrl) return "#";
    try {
      const url = new URL(rawUrl);
      const host = url.hostname.toLowerCase();
      // Preserve Amazon short links verbatim — never append ?tag=
      if (host === "link.amazon" || host === "amzn.to" || host.endsWith(".amzn.to")) {
        return rawUrl;
      }
      const tag = (config.amazonTag || "").trim();
      const isRealTag = tag !== "" && !tag.toUpperCase().startsWith("YOUR-");
      if (isRealTag && (host === "amazon.com" || host.endsWith(".amazon.com")) && !url.searchParams.has("tag")) {
        url.searchParams.set("tag", tag);
      }
      return url.toString();
    } catch {
      return rawUrl;
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Hydrate disclosure & contact placeholders
  document.querySelectorAll("[data-disclosure-short]").forEach((el) => {
    el.textContent = config.shortDisclosure || "";
  });
  document.querySelectorAll("[data-disclosure-full]").forEach((el) => {
    el.textContent = config.fullDisclosure || "";
  });
  document.querySelectorAll("[data-price-note]").forEach((el) => {
    el.textContent = config.priceNote || "";
  });
  document.querySelectorAll("[data-contact-email]").forEach((el) => {
    const email = config.contactEmail || "hello@neatdrivelab.com";
    if (el.tagName === "A") {
      el.href = "mailto:" + email;
    }
    el.textContent = email;
  });

  // Mobile navigation toggle
  const menuBtn = document.getElementById("mobile-menu-toggle");
  const mainNav = document.getElementById("main-nav");
  if (menuBtn && mainNav) {
    menuBtn.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
      menuBtn.textContent = isOpen ? "Close" : "Menu";
    });
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (mainNav.classList.contains("open")) {
          mainNav.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
          menuBtn.textContent = "Menu";
        }
      });
    });
  }

  // Dynamic hero stats
  const statGuides = document.getElementById("stat-guides");
  const statProducts = document.getElementById("stat-products");
  if (statGuides) statGuides.textContent = String(guides.length);
  if (statProducts) statProducts.textContent = String(products.length);

  // Render Balanced Editorial Guides Grid (auto-promote lead card when odd >= 3)
  const guidesGrid = document.getElementById("guides-grid");
  if (guidesGrid && guides.length) {
    const promoteLead = guides.length >= 3 && guides.length % 2 === 1;
    guidesGrid.innerHTML = guides
      .map(
        (g, idx) => `
      <article class="guide-card${promoteLead && idx === 0 ? " guide-card-featured" : ""}">
        <a href="${escapeHtml(resolvePath(g.slug))}" class="guide-media" aria-label="Read ${escapeHtml(g.title)}">
          <img src="${escapeHtml(resolvePath(g.image))}" alt="${escapeHtml(g.imageAlt)}" loading="${idx === 0 ? "eager" : "lazy"}" />
        </a>
        <div class="guide-body">
          <span class="eyebrow">${escapeHtml(g.eyebrow)}</span>
          <h3><a href="${escapeHtml(resolvePath(g.slug))}">${escapeHtml(g.title)}</a></h3>
          <p>${escapeHtml(g.excerpt)}</p>
          <div class="guide-footer">
            <span>${escapeHtml(g.readTime)}</span>
            <a href="${escapeHtml(resolvePath(g.slug))}" class="read-cta">Read guide →</a>
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  // Filterable Curated Finds Catalog
  const productsGrid = document.getElementById("products-grid");
  const categoryTabs = document.getElementById("category-tabs");
  const budgetSelect = document.getElementById("budget-filter");
  const searchInput = document.getElementById("search-input");
  const countLabel = document.getElementById("finds-count");

  let state = {
    category: "All",
    budget: "all",
    query: ""
  };

  function updateActiveTab(cat) {
    if (!categoryTabs) return;
    categoryTabs.querySelectorAll(".tab-btn").forEach((btn) => {
      const isMatch = btn.dataset.category === cat;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });
  }

  function renderProducts() {
    if (!productsGrid) return;

    const q = state.query.trim().toLowerCase();
    const filtered = products.filter((p) => {
      const catMatch = state.category === "All" || p.category === state.category;
      const budgetMatch = state.budget === "all" || p.budgetTier === state.budget;
      const queryMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.whyPicked.toLowerCase().includes(q) ||
        p.bestFor.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catMatch && budgetMatch && queryMatch;
    });

    if (countLabel) {
      countLabel.textContent = `${filtered.length} ${filtered.length === 1 ? "find" : "finds"}`;
    }

    if (filtered.length === 0) {
      productsGrid.innerHTML = `
        <div class="empty-state">
          <p><strong>No matching finds yet.</strong></p>
          <p>Try clearing your search or selecting another cabin zone.</p>
          <button type="button" class="btn btn-secondary btn-sm" id="reset-filters-btn">Reset filters</button>
        </div>`;
      const resetBtn = document.getElementById("reset-filters-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          state = { category: "All", budget: "all", query: "" };
          if (searchInput) searchInput.value = "";
          if (budgetSelect) budgetSelect.value = "all";
          updateActiveTab("All");
          renderProducts();
        });
      }
      return;
    }

    productsGrid.innerHTML = filtered
      .map(
        (p) => `
      <article class="product-card" id="product-${escapeHtml(p.id)}">
        <div class="product-media">
          <img src="${escapeHtml(resolvePath(p.image))}" alt="${escapeHtml(p.imageAlt)}" loading="lazy" />
        </div>
        <div class="product-body">
          <div class="product-meta-row">
            <span class="eyebrow">${escapeHtml(p.category)}</span>
            <span class="budget-note">${escapeHtml(p.budgetLabel)}</span>
          </div>
          <h3>${escapeHtml(p.title)}</h3>
          <p class="product-why">${escapeHtml(p.whyPicked)}</p>
          <p class="product-best"><strong>Best for:</strong> ${escapeHtml(p.bestFor)}</p>
          <div class="product-actions">
            <a
              href="${escapeHtml(buildAffiliateUrl(p.amazonUrl))}"
              class="btn btn-primary btn-sm btn-full"
              target="_blank"
              rel="nofollow sponsored noopener"
            >Check Live Price on Amazon ↗</a>
            <button
              type="button"
              class="btn-ghost-link"
              data-quickview="${escapeHtml(p.id)}"
            >Quick details</button>
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  if (categoryTabs) {
    const categories = ["All", ...new Set(products.map((p) => p.category))];
    categoryTabs.innerHTML = categories
      .map(
        (cat) => `
      <button
        type="button"
        class="tab-btn ${cat === "All" ? "active" : ""}"
        data-category="${escapeHtml(cat)}"
        aria-pressed="${cat === "All"}"
      >${cat === "All" ? "All Finds" : escapeHtml(cat)}</button>`
      )
      .join("");

    categoryTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-btn");
      if (!btn) return;
      state.category = btn.dataset.category;
      updateActiveTab(state.category);
      renderProducts();
    });
  }

  document.querySelectorAll("[data-jump-category]").forEach((link) => {
    link.addEventListener("click", () => {
      const cat = link.dataset.jumpCategory;
      if (cat && productsGrid) {
        state.category = cat;
        updateActiveTab(cat);
        renderProducts();
      }
    });
  });

  if (budgetSelect) {
    budgetSelect.addEventListener("change", (e) => {
      state.budget = e.target.value;
      renderProducts();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.query = e.target.value;
      renderProducts();
    });
  }

  renderProducts();

  // Inline product cards inside guides
  document.querySelectorAll("[data-embed-product]").forEach((slot) => {
    const id = slot.dataset.embedProduct;
    const p = products.find((item) => item.id === id);
    if (!p) return;

    const bullets = (p.features || []).map((f) => `<li>${escapeHtml(f)}</li>`).join("");
    slot.innerHTML = `
      <aside class="inline-product" aria-label="${escapeHtml(p.title)}">
        <div class="inline-product-img">
          <img src="${escapeHtml(resolvePath(p.image))}" alt="${escapeHtml(p.imageAlt)}" loading="lazy" />
        </div>
        <div>
          <div class="product-meta-row">
            <span class="eyebrow">${escapeHtml(p.category)}</span>
            <span class="budget-note">${escapeHtml(p.budgetLabel)}</span>
          </div>
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.whyPicked)}</p>
          <ul>${bullets}</ul>
          <a
            href="${escapeHtml(buildAffiliateUrl(p.amazonUrl))}"
            class="btn btn-primary btn-sm"
            target="_blank"
            rel="nofollow sponsored noopener"
          >Check Live Price on Amazon ↗</a>
        </div>
      </aside>`;
  });

  // Quick View Specs Modal
  const qvBackdrop = document.getElementById("quickview-backdrop");
  const qvContent = document.getElementById("qv-content");
  const qvClose = document.getElementById("qv-close");
  let lastFocusedEl = null;

  function closeQuickView() {
    if (!qvBackdrop) return;
    qvBackdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function openQuickView(prodId, triggerEl) {
    if (!qvBackdrop || !qvContent) return;
    const p = products.find((item) => item.id === prodId);
    if (!p) return;
    lastFocusedEl = triggerEl || document.activeElement;

    const bullets = (p.features || []).map((f) => `<li>${escapeHtml(f)}</li>`).join("");
    const guideSlug = p.guides && p.guides[0] ? `guides/${p.guides[0]}` : "";
    const guideBtn = guideSlug
      ? `<a href="${escapeHtml(resolvePath(guideSlug))}" class="btn btn-secondary btn-sm">Read Full Guide</a>`
      : "";

    qvContent.innerHTML = `
      <div class="qv-media">
        <img src="${escapeHtml(resolvePath(p.image))}" alt="${escapeHtml(p.imageAlt)}" />
      </div>
      <div class="qv-body">
        <div class="product-meta-row">
          <span class="eyebrow">${escapeHtml(p.category)}</span>
          <span class="budget-note">${escapeHtml(p.budgetLabel)}</span>
        </div>
        <h3 id="qv-title">${escapeHtml(p.title)}</h3>
        <p>${escapeHtml(p.whyPicked)}</p>
        <ul>${bullets}</ul>
        <p class="qv-best"><strong>Best for:</strong> ${escapeHtml(p.bestFor)}</p>
        <div class="qv-buttons">
          <a
            href="${escapeHtml(buildAffiliateUrl(p.amazonUrl))}"
            class="btn btn-primary btn-sm"
            target="_blank"
            rel="nofollow sponsored noopener"
          >Check Live Price on Amazon ↗</a>
          ${guideBtn}
        </div>
      </div>`;
    qvBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    if (qvClose) qvClose.focus();
  }

  if (productsGrid && qvBackdrop) {
    productsGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-quickview]");
      if (btn) openQuickView(btn.dataset.quickview, btn);
    });
    if (qvClose) qvClose.addEventListener("click", closeQuickView);
    qvBackdrop.addEventListener("click", (e) => {
      if (e.target === qvBackdrop) closeQuickView();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !qvBackdrop.hidden) closeQuickView();
    });
  }

  // Interactive article measuring/fit checklists (saved in localStorage)
  document.querySelectorAll("[data-checklist]").forEach((listEl) => {
    const key = "neatdrivelab_check_" + listEl.dataset.checklist;
    const boxes = Array.from(listEl.querySelectorAll('input[type="checkbox"]'));
    const progressEl = listEl.querySelector("[data-checklist-progress]") || document.getElementById("checklist-progress");
    const resetBtn = listEl.querySelector("[data-checklist-reset]");

    let saved = [];
    try {
      saved = JSON.parse(localStorage.getItem(key) || "[]");
    } catch {
      saved = [];
    }

    function syncProgress() {
      let done = 0;
      boxes.forEach((box, i) => {
        const row = box.closest(".check-row");
        if (box.checked) {
          done += 1;
          if (row) row.classList.add("done");
        } else if (row) {
          row.classList.remove("done");
        }
        saved[i] = box.checked;
      });
      if (progressEl) {
        progressEl.textContent =
          done === boxes.length
            ? `All ${done} checked — ready to measure & compare!`
            : `${done} of ${boxes.length} checked`;
      }
      try {
        localStorage.setItem(key, JSON.stringify(saved));
      } catch {
        // Ignore storage errors in private browsing
      }
    }

    boxes.forEach((box, i) => {
      if (saved[i]) box.checked = true;
      box.addEventListener("change", syncProgress);
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        boxes.forEach((b) => {
          b.checked = false;
        });
        syncProgress();
      });
    }

    syncProgress();
  });

  // Newsletter static preview form (ready for MailerLite / Buttondown)
  const newsletterForm = document.getElementById("newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailInput = document.getElementById("newsletter-email");
      const status = document.getElementById("newsletter-status");
      if (!emailInput || !status) return;
      const value = emailInput.value.trim();
      if (!value || !value.includes("@") || !value.includes(".")) {
        status.textContent = "Please enter a valid email address.";
        return;
      }
      status.textContent =
        "Preview mode: no data stored yet. Connect your MailerLite or Buttondown endpoint in app.js when ready.";
      emailInput.value = "";
    });
  }

  // Copy contact email button
  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = config.contactEmail || "hello@neatdrivelab.com";
      try {
        await navigator.clipboard.writeText(email);
        const old = copyBtn.textContent;
        copyBtn.textContent = "Copied!";
        setTimeout(() => {
          copyBtn.textContent = old;
        }, 1800);
      } catch {
        copyBtn.textContent = email;
      }
    });
  }

  // Scroll-reveal transitions
  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }
  }

  // Reading progress bar on guide pages
  if (document.querySelector(".article-cover")) {
    const bar = document.createElement("div");
    bar.className = "read-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);
    function updateBar() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      bar.style.width = pct + "%";
    }
    window.addEventListener("scroll", updateBar, { passive: true });
    updateBar();
  }
})();
