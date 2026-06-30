document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const primaryNav = document.getElementById("primaryNav");
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const collegeHeader = document.getElementById("collegeHeader");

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

  const modalOverlay = document.getElementById("visitorModal");
  const modalImg = document.getElementById("visitorModalImg");
  const modalCategory = document.getElementById("visitorModalCategory");
  const modalTitle = document.getElementById("visitorModalTitle");
  const modalDesc = document.getElementById("visitorModalDesc");
  const modalHighlight = document.getElementById("visitorModalHighlight");
  const modalClose = document.getElementById("visitorModalClose");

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

  document.querySelectorAll(".visitor-card").forEach(card => {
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
