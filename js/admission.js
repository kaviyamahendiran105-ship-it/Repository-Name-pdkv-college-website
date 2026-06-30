document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const primaryNav = document.getElementById("primaryNav");
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const collegeHeader = document.getElementById("collegeHeader");

  const admissionForm = document.getElementById("admissionForm");
  const formAlert = document.getElementById("formAlert");

  const requiredFields = [
    "studentName",
    "fatherName",
    "mobileNumber",
    "emailAddress",
    "dateOfBirth",
    "gender",
    "community",
    "stateBoard",
    "yearOfPassing",
    "courseInterested",
    "address",
    "declaration"
  ];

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

  /* FORM VALIDATION — only on submit */
  function clearAllErrors() {
    requiredFields.forEach((fieldId) => {
      const field = document.getElementById(fieldId);
      if (!field) return;
      const formField = field.closest(".form-field");
      const errorEl = formField ? formField.querySelector(".error-message") : null;
      if (formField) formField.classList.remove("has-error");
      if (errorEl) errorEl.textContent = "";
    });
    if (formAlert) {
      formAlert.style.display = "none";
    }
  }

  function setError(fieldId, message) {
    const field = document.getElementById(fieldId);
    if (!field) return;
    const formField = field.closest(".form-field");
    const errorEl = formField ? formField.querySelector(".error-message") : null;
    if (formField) formField.classList.add("has-error");
    if (errorEl) errorEl.textContent = message;
  }

  function validateField(fieldId) {
    const field = document.getElementById(fieldId);
    if (!field) return true;

    const value = field.type === "checkbox" ? field.checked : field.value.trim();

    if (field.type === "checkbox") {
      if (!value) {
        setError(fieldId, "Please accept the declaration.");
        return false;
      }
      return true;
    }

    if (!value) {
      setError(fieldId, "This field is required.");
      return false;
    }

    if (fieldId === "emailAddress") {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(field.value.trim())) {
        setError(fieldId, "Enter a valid email address.");
        return false;
      }
    }

    if (fieldId === "mobileNumber") {
      const digitsOnly = field.value.replace(/\D/g, "");
      if (digitsOnly.length < 10) {
        setError(fieldId, "Enter a valid mobile number.");
        return false;
      }
    }

    return true;
  }

  function showSuccessPopup() {
    const overlay = document.createElement("div");
    overlay.className = "success-popup-overlay";
    overlay.innerHTML = `
      <div class="success-popup">
        <div class="success-popup-icon"><i class="fas fa-check-circle"></i></div>
        <h3>Admission Enquiry Submitted!</h3>
        <p>Your admission enquiry has been recorded successfully. Our admissions team will contact you shortly.</p>
        <button class="success-popup-btn">OK</button>
      </div>
    `;
    overlay.querySelector(".success-popup-btn").addEventListener("click", () => {
      overlay.remove();
    });
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) overlay.remove();
    });
    document.body.appendChild(overlay);
  }

  clearAllErrors();

  if (admissionForm) {
    admissionForm.addEventListener("submit", (event) => {
      event.preventDefault();
      clearAllErrors();

      let isValid = true;

      requiredFields.forEach((fieldId) => {
        if (!validateField(fieldId)) isValid = false;
      });

      if (!isValid) {
        if (formAlert) {
          formAlert.style.display = "flex";
          formAlert.classList.remove("success");
          formAlert.innerHTML = `
            <i class="fas fa-circle-exclamation"></i>
            <span>There was a problem with your submission. Please review the fields below.</span>
          `;
        }
        return;
      }

      showSuccessPopup();
      admissionForm.reset();
    });
  }

  /* IMAGE FALLBACK */
  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", function () {
      if (this.dataset.fallbackApplied === "true") return;

      const src = this.getAttribute("src") || "";
      let fallback = "https://placehold.co/800x600/e7eef7/24425f?text=Upload+Image";

      if (src.includes("pdkv_logo")) {
        fallback = "https://placehold.co/260x120/ffffff/24425f?text=PDKV+Logo";
      } else if (src.includes("pdkv_front")) {
        fallback = "https://placehold.co/1600x700/2b77bf/ffffff?text=Upload+College+Front+Image";
      }

      this.src = fallback;
      this.dataset.fallbackApplied = "true";
    });
  });
});
