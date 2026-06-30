document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const primaryNav = document.getElementById("primaryNav");
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const collegeHeader = document.getElementById("collegeHeader");
  const topBar = document.getElementById("topBar");

  if (mobileMenuBtn && primaryNav) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
      mobileMenuBtn.innerHTML = isOpen ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    });
    document.addEventListener("click", (e) => {
      const n = primaryNav.contains(e.target), b = mobileMenuBtn.contains(e.target);
      if (!n && !b && primaryNav.classList.contains("open")) {
        primaryNav.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
      }
    });
    primaryNav.querySelectorAll(".nav-link").forEach(l => l.addEventListener("click", () => {
      primaryNav.classList.remove("open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
      mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    }));
  }

  function updateHeader() {
    if (!collegeHeader) return;
    collegeHeader.classList.toggle("header-scrolled", window.scrollY > 30);
  }
  updateHeader();
  window.addEventListener("scroll", updateHeader);

  function syncTopbar() {
    if (!topBar || !collegeHeader) return;
    const h = topBar.offsetHeight;
    document.documentElement.style.setProperty("--topbar-height", h + "px");
    collegeHeader.style.top = h + "px";
  }
  syncTopbar();
  window.addEventListener("resize", syncTopbar);

  if (themeToggleBtn) {
    const saved = localStorage.getItem("pdkv-theme");
    if (saved === "dark") { body.classList.add("dark-mode"); themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>'; }
    else { themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>'; }
    themeToggleBtn.addEventListener("click", () => {
      body.classList.toggle("dark-mode");
      localStorage.setItem("pdkv-theme", body.classList.contains("dark-mode") ? "dark" : "light");
      themeToggleBtn.innerHTML = body.classList.contains("dark-mode") ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    });
  }

  const revealEls = document.querySelectorAll(".achievement-grid, .filter-bar, .cta-card");
  if (revealEls.length) {
    const ro = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("revealed"); });
    }, { threshold: 0.1 });
    revealEls.forEach((el, i) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(30px)";
      el.style.transition = `opacity 0.6s ease ${i*0.08}s, transform 0.6s ease ${i*0.08}s`;
      ro.observe(el);
    });
    document.addEventListener("scroll", () => {
      revealEls.forEach(el => { if (el.classList.contains("revealed")) { el.style.opacity = "1"; el.style.transform = "translateY(0)"; } });
    });
  }

  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".achievement-card");
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");
      cards.forEach(card => {
        if (filter === "all" || card.getAttribute("data-category") === filter) {
          card.style.display = "";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  const modalOverlay = document.getElementById("achievementModal");
  const modalImg = document.getElementById("modalImg");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalHighlight = document.getElementById("modalHighlight");
  const modalClose = document.getElementById("modalClose");

  function openModal(imgSrc, category, title, desc, highlight) {
    if (!modalOverlay) return;
    modalImg.src = imgSrc;
    modalCategory.textContent = category;
    modalTitle.textContent = title;
    modalDesc.innerHTML = desc;
    modalHighlight.innerHTML = highlight;
    modalOverlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove("open");
    document.body.style.overflow = "";
  }

  cards.forEach(card => {
    card.addEventListener("click", () => {
      const img = card.getAttribute("data-img");
      const cat = card.getAttribute("data-category");
      const title = card.getAttribute("data-title");
      const desc = card.getAttribute("data-desc");
      const highlight = card.getAttribute("data-highlight");
      openModal(img, cat, title, desc, highlight);
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalOverlay) {
    modalOverlay.addEventListener("click", (e) => { if (e.target === modalOverlay) closeModal(); });
  }
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modalOverlay?.classList.contains("open")) closeModal(); });

  const backBtn = document.getElementById("backToTop");
  if (backBtn) {
    window.addEventListener("scroll", () => backBtn.classList.toggle("visible", window.scrollY > 500));
    backBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  document.querySelectorAll("img").forEach(img => {
    img.addEventListener("error", function() {
      if (this.dataset.fallbackApplied === "true") return;
      const src = this.getAttribute("src") || "";
      let fb = "https://placehold.co/800x600/e7eef7/24425f?text=Upload+Image";
      if (src.includes("pdkv_logo")) fb = "https://placehold.co/260x120/ffffff/24425f?text=PDKV+Logo";
      else if (src.includes("pdkv_front")) fb = "https://placehold.co/1600x700/2b77bf/ffffff?text=Upload+College+Front+Image";
      this.src = fb;
      this.dataset.fallbackApplied = "true";
    });
  });
});
