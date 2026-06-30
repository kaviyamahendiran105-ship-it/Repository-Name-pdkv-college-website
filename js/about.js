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
    ".leader-grid, .leader-message-inner, .about-college-grid, .vm-grid, .values-grid, .photo-facilities-grid, .cta-card"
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

  const statEls = document.querySelectorAll(".stat-number-mini");

  function animateStat(el) {
    const target = parseInt(el.getAttribute("data-target"), 10);
    if (!target) return;
    let current = 0;
    const increment = Math.max(1, Math.floor(target / 40));
    const stepTime = Math.max(16, Math.floor(1200 / (target / increment)));

    function tick() {
      current += increment;
      if (current >= target) {
        el.textContent = target + (el.dataset.suffix || "");
        return;
      }
      el.textContent = current;
      setTimeout(tick, stepTime);
    }
    tick();
  }

  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          if (!el.dataset.animated) {
            el.dataset.animated = "true";
            animateStat(el);
          }
        }
      });
    },
    { threshold: 0.5 }
  );

  statEls.forEach((el) => statsObserver.observe(el));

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
      } else if (src.includes("pdkv_front")) {
        fallback = "https://placehold.co/1600x700/2b77bf/ffffff?text=Upload+College+Front+Image";
      } else if (src.includes("chairman")) {
        fallback = "https://placehold.co/400x500/1a5a8a/ffffff?text=Chairman+Photo";
      } else if (src.includes("vc")) {
        fallback = "https://placehold.co/400x500/1a5a8a/ffffff?text=Vice+Chairman+Photo";
      } else if (src.includes("principal")) {
        fallback = "https://placehold.co/400x500/1a5a8a/ffffff?text=Principal+Photo";
      }
      this.src = fallback;
      this.dataset.fallbackApplied = "true";
    });
  });
});
