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
      mobileMenuBtn.innerHTML = isOpen
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
    });

    document.addEventListener("click", (event) => {
      const clickedNav = primaryNav.contains(event.target);
      const clickedBtn = mobileMenuBtn.contains(event.target);
      if (!clickedNav && !clickedBtn && primaryNav.classList.contains("open")) {
        primaryNav.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
      }
    });

    primaryNav.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
      });
    });
  }

  function updateHeaderOnScroll() {
    if (!collegeHeader) return;
    if (window.scrollY > 30) {
      collegeHeader.classList.add("header-scrolled");
    } else {
      collegeHeader.classList.remove("header-scrolled");
    }
  }

  updateHeaderOnScroll();
  window.addEventListener("scroll", updateHeaderOnScroll);

  function syncTopbarHeight() {
    if (!topBar || !collegeHeader) return;
    const h = topBar.offsetHeight;
    document.documentElement.style.setProperty("--topbar-height", h + "px");
    collegeHeader.style.top = h + "px";
  }

  syncTopbarHeight();
  window.addEventListener("resize", syncTopbarHeight);

  if (themeToggleBtn) {
    const savedTheme = localStorage.getItem("pdkv-theme");
    if (savedTheme === "dark") {
      body.classList.add("dark-mode");
      themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
      themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
    }

    themeToggleBtn.addEventListener("click", () => {
      body.classList.toggle("dark-mode");
      const isDark = body.classList.contains("dark-mode");
      localStorage.setItem("pdkv-theme", isDark ? "dark" : "light");
      themeToggleBtn.innerHTML = isDark
        ? '<i class="fas fa-sun"></i>'
        : '<i class="fas fa-moon"></i>';
    });
  }

  const revealElements = document.querySelectorAll(
    ".institutions-grid, .branches-list, .cta-card, .section-head"
  );

  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      { threshold: 0.1 }
    );

    revealElements.forEach((el, i) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(30px)";
      el.style.transition = `opacity 0.6s ease ${i * 0.08}s, transform 0.6s ease ${i * 0.08}s`;
      revealObserver.observe(el);
    });

    document.addEventListener("scroll", () => {
      revealElements.forEach((el) => {
        if (el.classList.contains("revealed")) {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
        }
      });
    });
  }

  const backBtn = document.getElementById("backToTop");
  if (backBtn) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 500) {
        backBtn.classList.add("visible");
      } else {
        backBtn.classList.remove("visible");
      }
    });

    backBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", function () {
      if (this.dataset.fallbackApplied === "true") return;
      const src = this.getAttribute("src") || "";
      let fallback = "https://placehold.co/800x600/e7eef7/24425f?text=Upload+Image";
      if (src.includes("pdkv_logo")) {
        fallback = "https://placehold.co/260x120/ffffff/24425f?text=PDKV+Logo";
      } else if (src.includes("pdkv_front") || src.includes("pdkv_inside")) {
        fallback = "https://placehold.co/1600x700/2b77bf/ffffff?text=Upload+Campus+Image";
      } else if (src.includes("psvp")) {
        fallback = "https://placehold.co/600x400/1a5a8a/ffffff?text=PSV+Engineering+College";
      } else if (src.includes("arts")) {
        fallback = "https://placehold.co/600x400/2b78bf/ffffff?text=PSV+Arts+%26+Science+College";
      } else if (src.includes("school1")) {
        fallback = "https://placehold.co/600x400/08335d/ffffff?text=New+Prince+School+Adambakkam";
      } else if (src.includes("sch2")) {
        fallback = "https://placehold.co/600x400/4a8fc7/ffffff?text=New+Prince+School+Ullagaram";
      } else if (src.includes("school3")) {
        fallback = "https://placehold.co/600x400/062644/ffffff?text=Prince+School+Madipakkam";
      }
      this.src = fallback;
      this.dataset.fallbackApplied = "true";
    });
  });
});
