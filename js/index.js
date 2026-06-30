document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const primaryNav = document.getElementById("primaryNav");
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const collegeHeader = document.getElementById("collegeHeader");

  /* MOBILE MENU */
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

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
      });
    });
  }

  /* STICKY HEADER SCROLL EFFECT */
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

  /* THEME TOGGLE */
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

  /* SMOOTH SCROLL */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const headerOffset = 90;
      const targetPosition =
        target.getBoundingClientRect().top + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth"
      });
    });
  });

  /* ACTIVE NAV ON SCROLL */
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = [...navLinks]
    .map((link) => {
      const href = link.getAttribute("href");
      if (href && href.startsWith("#")) {
        return document.querySelector(href);
      }
      return null;
    })
    .filter(Boolean);

  function updateActiveNav() {
    let currentId = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        currentId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === `#${currentId}` || (currentId === "" && href === "#home"));
    });
  }

  window.addEventListener("scroll", updateActiveNav);
  updateActiveNav();

  /* STATS COUNTER */
  const statNumbers = document.querySelectorAll(".stat-number[data-target]");

  const statObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const el = entry.target;
        const target = parseInt(el.getAttribute("data-target"), 10);
        if (isNaN(target)) return;

        let current = 0;
        const increment = Math.max(1, Math.floor(target / 80));

        const updateCounter = () => {
          current += increment;
          if (current >= target) {
            el.textContent = target.toLocaleString();
            statObserver.unobserve(el);
            return;
          }
          el.textContent = current.toLocaleString();
          requestAnimationFrame(updateCounter);
        };

        updateCounter();
      });
    },
    { threshold: 0.4 }
  );

  statNumbers.forEach((stat) => statObserver.observe(stat));

  /* IMAGE FALLBACKS */
  const fallbackMap = {
    hero: "https://placehold.co/1600x800/2b77bf/ffffff?text=Upload+PDKV+Front+Image",
    campus: "https://placehold.co/800x600/dbe7f3/24425f?text=Upload+Campus+Photo",
    logo: "https://placehold.co/240x120/ffffff/24425f?text=PDKV+Logo",
    company: "https://placehold.co/300x120/ffffff/24425f?text=Company+Logo"
  };

  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", function () {
      if (this.dataset.fallbackApplied === "true") return;

      const src = this.getAttribute("src") || "";
      let fallback = fallbackMap.campus;

      if (src.includes("pdkv_front")) fallback = fallbackMap.hero;
      else if (src.includes("pdkv_logo")) fallback = fallbackMap.logo;
      else if (
        src.includes("TCS") ||
        src.includes("ZOHO") ||
        src.includes("Capgemini") ||
        src.includes("TM_Logo")
      ) fallback = fallbackMap.company;
      else if (src.includes("campus")) fallback = fallbackMap.campus;

      this.src = fallback;
      this.dataset.fallbackApplied = "true";
    });
  });
});