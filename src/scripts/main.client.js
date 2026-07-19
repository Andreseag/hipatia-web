import { supabase, TABLA_SOLICITUDES } from "../lib/supabaseClient.js";

// Header scroll effect
const header = document.getElementById("header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// Mobile menu toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileNav = document.getElementById("mobileNav");
mobileMenuBtn.addEventListener("click", () => {
  const isExpanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
  mobileMenuBtn.setAttribute("aria-expanded", !isExpanded);
  mobileNav.classList.toggle("active");
});
mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("active");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  });
});

// Intersection Observer for fade-in animations
const observerOptions = { root: null, rootMargin: "0px", threshold: 0.1 };
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, observerOptions);
document.querySelectorAll(".fade-in").forEach((el) => {
  observer.observe(el);
});

// Counter animation for stats
const statNumbers = document.querySelectorAll(".stat-number");
let statsAnimated = false;
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !statsAnimated) {
        statsAnimated = true;
        statNumbers.forEach((stat) => {
          const target = parseInt(stat.getAttribute("data-target"));
          const duration = 2000;
          const step = target / (duration / 16);
          let current = 0;
          const updateCounter = () => {
            current += step;
            if (current < target) {
              stat.textContent = Math.floor(current);
              requestAnimationFrame(updateCounter);
            } else {
              stat.textContent = target;
            }
          };
          updateCounter();
        });
      }
    });
  },
  { threshold: 0.5 },
);
const statsSection = document.querySelector(".stats");
if (statsSection) {
  statsObserver.observe(statsSection);
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// Program filters
const filterBtns = document.querySelectorAll(".filter-btn");
const programCards = document.querySelectorAll(".program-detailed-card");
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.getAttribute("data-filter");
    programCards.forEach((card) => {
      const category = card.getAttribute("data-category");
      if (filter === "todos" || category === filter) {
        card.classList.remove("hidden-card");
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";
        setTimeout(() => {
          card.style.transition = "opacity 0.4s ease, transform 0.4s ease";
          card.style.opacity = "1";
          card.style.transform = "translateY(0)";
        }, 50);
      } else {
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";
        setTimeout(() => {
          card.classList.add("hidden-card");
        }, 300);
      }
    });
  });
});

// Gallery filters (instalaciones) — usa data-gallery-filter, no .filter-btn,
// para no chocar con el filtro de programas de arriba.
const galleryFilterBtns = document.querySelectorAll("[data-gallery-filter]");
const galleryItems = document.querySelectorAll(".gallery-item");
galleryFilterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    galleryFilterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.getAttribute("data-gallery-filter");
    galleryItems.forEach((item) => {
      const category = item.getAttribute("data-gallery-category");
      item.hidden = !(filter === "todos" || category === filter);
    });
  });
});

// Gallery lightbox
const galleryDataEl = document.getElementById("galleryData");
if (galleryDataEl) {
  const galleryData = JSON.parse(galleryDataEl.textContent);
  const lightbox = document.getElementById("galleryLightbox");
  const lightboxImg = document.getElementById("galleryLightboxImg");
  const lightboxCaption = document.getElementById("galleryLightboxCaption");
  const lightboxClose = document.getElementById("galleryLightboxClose");
  const lightboxPrev = document.getElementById("galleryLightboxPrev");
  const lightboxNext = document.getElementById("galleryLightboxNext");
  let currentIndex = 0;

  function visibleIndexes() {
    return Array.from(galleryItems)
      .filter((item) => !item.hidden)
      .map((item) => parseInt(item.getAttribute("data-gallery-index"), 10));
  }

  function openLightbox(index) {
    currentIndex = index;
    const foto = galleryData[index];
    lightboxImg.src = foto.src;
    lightboxImg.alt = foto.alt;
    lightboxCaption.textContent = foto.titulo;
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }

  function showRelative(step) {
    const visibles = visibleIndexes();
    if (visibles.length === 0) return;
    const posActual = visibles.indexOf(currentIndex);
    const posSiguiente = (posActual + step + visibles.length) % visibles.length;
    openLightbox(visibles[posSiguiente]);
  }

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      openLightbox(parseInt(item.getAttribute("data-gallery-index"), 10));
    });
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", () => showRelative(-1));
  lightboxNext.addEventListener("click", () => showRelative(1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showRelative(-1);
    if (e.key === "ArrowRight") showRelative(1);
  });
}

// FAQ accordion
const faqQuestions = document.querySelectorAll(".faq-question");
faqQuestions.forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".faq-item");
    const isOpen = item.classList.contains("open");
    item.classList.toggle("open", !isOpen);
    btn.setAttribute("aria-expanded", String(!isOpen));
  });
});

// Program toggle expand/collapse
const programToggles = document.querySelectorAll(".program-toggle");
programToggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const card = toggle.closest(".program-detailed-card");
    const details = card.querySelector(".program-details");
    const isExpanded = toggle.getAttribute("aria-expanded") === "true";
    const span = toggle.querySelector("span");
    toggle.setAttribute("aria-expanded", !isExpanded);
    details.classList.toggle("expanded");
    span.textContent = isExpanded
      ? "Ver detalles completos"
      : "Ocultar detalles";
  });
});

// Contact form validation and submission
const contactForm = document.getElementById("contactForm");
const submitBtn = document.getElementById("submitBtn");
const formSuccess = document.getElementById("formSuccess");
const formSubmitError = document.getElementById("formSubmitError");
contactForm.addEventListener("submit", async function (e) {
  e.preventDefault();
  formSubmitError.classList.remove("visible");
  document
    .querySelectorAll(".form-group")
    .forEach((g) => g.classList.remove("has-error"));
  let isValid = true;
  const nombre = document.getElementById("nombre");
  if (!nombre.value.trim()) {
    nombre.closest(".form-group").classList.add("has-error");
    isValid = false;
  }
  const email = document.getElementById("email");
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.value.trim())) {
    email.closest(".form-group").classList.add("has-error");
    isValid = false;
  }
  const programa = document.getElementById("programa");
  if (!programa.value) {
    programa.closest(".form-group").classList.add("has-error");
    isValid = false;
  }
  if (!isValid) return;
  submitBtn.classList.add("is-loading");
  submitBtn.disabled = true;

  const formData = new FormData(contactForm);
  const payload = {
    nombre: nombre.value.trim(),
    email: email.value.trim(),
    telefono: formData.get("telefono")?.toString().trim() || null,
    programa: programa.value,
    mensaje: formData.get("mensaje")?.toString().trim() || null,
    source: formData.get("source")?.toString() || "hipatia-web",
  };

  const { error } = await supabase.from(TABLA_SOLICITUDES).insert([payload]);

  submitBtn.classList.remove("is-loading");
  submitBtn.disabled = false;

  if (error) {
    console.error("Error al guardar la solicitud en Supabase:", error);
    formSubmitError.classList.add("visible");
    formSubmitError.scrollIntoView({ behavior: "smooth", block: "nearest" });
    return;
  }

  contactForm.reset();
  formSuccess.classList.add("visible");
  formSuccess.scrollIntoView({ behavior: "smooth", block: "nearest" });
  setTimeout(() => {
    formSuccess.classList.remove("visible");
  }, 8000);
});
["nombre", "email", "programa"].forEach((id) => {
  const el = document.getElementById(id);
  el.addEventListener("input", () => {
    el.closest(".form-group").classList.remove("has-error");
  });
});
