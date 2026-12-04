document.addEventListener("DOMContentLoaded", () => {
  const langButtons = document.querySelectorAll(".lang-btn");
  const translatable = document.querySelectorAll("[data-en][data-ua]");
  const applyLanguage = (language) => {
    const lang = language === "ua" ? "ua" : "en";
    document.documentElement.lang = lang;
    translatable.forEach((element) => {
      const value = element.getAttribute("data-" + lang);
      if (value !== null) element.innerHTML = value;
    });
    langButtons.forEach((button) => {
      const active = button.dataset.lang === lang;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    try { localStorage.setItem("nexus-site-language", lang); } catch (_) {}
  };

  let savedLanguage = "en";
  try { savedLanguage = localStorage.getItem("nexus-site-language") || "en"; } catch (_) {}
  applyLanguage(savedLanguage);
  langButtons.forEach((button) => button.addEventListener("click", () => applyLanguage(button.dataset.lang)));

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
    mainNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }));
  }

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    });
  });

  const header = document.querySelector(".header");
  const updateHeader = () => {
    if (header) header.classList.toggle("scrolled", window.scrollY > 20);
  };
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".eco-card,.product-copy,.product-visual,.box-card,.task-row,.economy-card,.roadmap-item,.faq-item,.whitepaper-card").forEach((item) => {
    item.classList.add("reveal");
    observer.observe(item);
  });

  document.querySelectorAll(".faq-item").forEach((item) => {
    item.addEventListener("toggle", () => {
      if (item.open) document.querySelectorAll(".faq-item").forEach((other) => {
        if (other !== item) other.removeAttribute("open");
      });
    });
  });

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  console.log("NEXUS website initialized");
});