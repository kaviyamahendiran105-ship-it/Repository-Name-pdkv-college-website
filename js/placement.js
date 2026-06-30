document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const primaryNav    = document.getElementById("primaryNav");
  const themeToggleBtn= document.getElementById("themeToggleBtn");
  const collegeHeader = document.getElementById("collegeHeader");

  /* ── DYNAMIC TOPBAR HEIGHT → header offset ── */
  const topBar = document.getElementById("topBar");
  function syncTopbarHeight() {
    if (!topBar || !collegeHeader) return;
    const h = topBar.offsetHeight;
    document.documentElement.style.setProperty("--topbar-height", h + "px");
    collegeHeader.style.top = h + "px";
  }
  syncTopbarHeight();
  window.addEventListener("resize", syncTopbarHeight);

  /* ── MOBILE MENU ── */
  if (mobileMenuBtn && primaryNav) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
      mobileMenuBtn.innerHTML = isOpen
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
    });
    document.addEventListener("click", (e) => {
      if (!primaryNav.contains(e.target) && !mobileMenuBtn.contains(e.target) && primaryNav.classList.contains("open")) {
        primaryNav.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
      }
    });
    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
      });
    });
  }

  /* ── STICKY HEADER ── */
  function updateHeader() {
    if (!collegeHeader) return;
    collegeHeader.classList.toggle("header-scrolled", window.scrollY > 30);
    // Keep header below topbar even after scroll
    if (topBar) collegeHeader.style.top = topBar.offsetHeight + "px";
  }
  updateHeader();
  window.addEventListener("scroll", updateHeader);

  /* ── THEME ── */
  if (themeToggleBtn) {
    const saved = localStorage.getItem("pdkv-theme");
    if (saved === "dark") {
      body.classList.add("dark-mode");
      themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
      themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
    }
    themeToggleBtn.addEventListener("click", () => {
      body.classList.toggle("dark-mode");
      const isDark = body.classList.contains("dark-mode");
      localStorage.setItem("pdkv-theme", isDark ? "dark" : "light");
      themeToggleBtn.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    });
  }

  /* ── SMOOTH SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", function (e) {
      const id = this.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.pageYOffset - 100, behavior: "smooth" });
    });
  });

  /* ── STATS COUNTER ── */
  const statEls = document.querySelectorAll(".stat-number[data-target]");
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target  = parseInt(el.getAttribute("data-target"), 10);
      const suffix  = el.getAttribute("data-suffix") || "";
      if (isNaN(target)) return;
      let current = 0;
      const inc = Math.max(1, Math.floor(target / 80));
      const tick = () => {
        current = Math.min(current + inc, target);
        // Display as plain number + suffix (suffix already contains K+ if needed)
        el.textContent = current.toLocaleString() + suffix;
        if (current < target) requestAnimationFrame(tick);
        else {
          el.textContent = target.toLocaleString() + suffix;
          statObserver.unobserve(el);
        }
      };
      tick();
    });
  }, { threshold: 0.4 });
  statEls.forEach((s) => statObserver.observe(s));



  /* ── ACHIEVEMENT MODAL (matching achievement page) ── */
  const achModal = document.getElementById("achievementModal");
  const achModalImg = document.getElementById("modalImg");
  const achModalCategory = document.getElementById("modalCategory");
  const achModalTitle = document.getElementById("modalTitle");
  const achModalDesc = document.getElementById("modalDesc");
  const achModalHighlight = document.getElementById("modalHighlight");
  const achModalClose = document.getElementById("modalClose");

  function openAchievementModal(imgSrc, category, title, desc, highlight) {
    if (!achModal) return;
    achModalImg.src = imgSrc;
    achModalCategory.textContent = category;
    achModalTitle.textContent = title;
    achModalDesc.innerHTML = desc;
    achModalHighlight.innerHTML = highlight;
    achModal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeAchievementModal() {
    if (!achModal) return;
    achModal.classList.remove("open");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".achievement-card").forEach((card) => {
    card.addEventListener("click", () => {
      const img = card.getAttribute("data-img");
      const cat = card.getAttribute("data-category");
      const title = card.getAttribute("data-title");
      const desc = card.getAttribute("data-desc");
      const highlight = card.getAttribute("data-highlight");
      openAchievementModal(img, cat, title, desc, highlight);
    });
  });

  if (achModalClose) achModalClose.addEventListener("click", closeAchievementModal);
  if (achModal) {
    achModal.addEventListener("click", (e) => { if (e.target === achModal) closeAchievementModal(); });
  }
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && achModal?.classList.contains("open")) closeAchievementModal(); });

  /* ── CARD CLICK HANDLERS ── */

  /* ── SCROLL REVEAL ── */
  const revealEls = document.querySelectorAll(
    ".stat-card, .badge-card, .tpo-card, .process-step, .achievement-card, .company-card"
  );
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.10 });

  revealEls.forEach((el, i) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(22px)";
    el.style.transition = `opacity 0.5s ease ${(i % 8) * 0.07}s, transform 0.5s ease ${(i % 8) * 0.07}s`;
    revealObserver.observe(el);
  });

  document.head.insertAdjacentHTML("beforeend",
    `<style>.revealed{opacity:1!important;transform:none!important}</style>`
  );

  /* ── IMAGE FALLBACKS ── */
  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", function () {
      if (this.dataset.fb === "1") return;
      this.dataset.fb = "1";
      const src = this.getAttribute("src") || "";
      if (src.includes("pdkv_logo")) {
        this.src = "https://placehold.co/240x120/0a3a6a/ffffff?text=PDKV+Logo";
      } else if (src.includes("TCS") || src.includes("ZOHO") || src.includes("Capgemini") || src.includes("TM_Logo")) {
        this.src = "https://placehold.co/200x80/ffffff/24425f?text=Logo";
      } else {
        this.src = "https://placehold.co/800x500/2b77bf/ffffff?text=PDKV+Placement+Photo";
      }
    });
  });
});