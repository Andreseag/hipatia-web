import { d as createAstro, c as createComponent, b as addAttribute, e as renderHead, f as renderSlot, a as renderTemplate } from './astro/server_BJvfNyyW.mjs';
import 'kleur/colors';
import 'html-escaper';
import 'clsx';
/* empty css                         */

if (typeof window === "undefined" || typeof document === "undefined") {
  throw new Error("Client script only runs in the browser");
}
let supabase = null;
try {
  const { createClient } = await import('@supabase/supabase-js');
  const supabaseUrl = undefined                                   ;
  const supabaseAnonKey = undefined                                        ;
  supabase = supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;
} catch (error) {
  console.warn("Supabase no disponible en este entorno", error);
}
const header = document.getElementById("header");
if (header) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
}
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileNav = document.getElementById("mobileNav");
if (mobileMenuBtn && mobileNav) {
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
}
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
const statNumbers = document.querySelectorAll(".stat-number");
let statsAnimated = false;
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !statsAnimated) {
        statsAnimated = true;
        statNumbers.forEach((stat) => {
          const target = parseInt(stat.getAttribute("data-target"));
          const duration = 2e3;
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
  { threshold: 0.5 }
);
const statsSection = document.querySelector(".stats");
if (statsSection) {
  statsObserver.observe(statsSection);
}
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});
const filterBtns = document.querySelectorAll(".filter-btn");
const programCards = document.querySelectorAll(".program-detailed-card");
if (filterBtns.length && programCards.length) {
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
}
const programToggles = document.querySelectorAll(".program-toggle");
programToggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const card = toggle.closest(".program-detailed-card");
    const details = card.querySelector(".program-details");
    const isExpanded = toggle.getAttribute("aria-expanded") === "true";
    const span = toggle.querySelector("span");
    toggle.setAttribute("aria-expanded", !isExpanded);
    details.classList.toggle("expanded");
    span.textContent = isExpanded ? "Ver detalles completos" : "Ocultar detalles";
  });
});
const saveProspect = async (data) => {
  const payload = {
    nombre: data.nombre || "",
    email: data.email || "",
    telefono: data.telefono || "",
    programa: data.programa || "",
    mensaje: data.mensaje || "",
    source: data.source || "hipatia-web",
    created_at: (/* @__PURE__ */ new Date()).toISOString()
  };
  const stored = localStorage.getItem("hipatia-prospects");
  const prospects = stored ? JSON.parse(stored) : [];
  prospects.push(payload);
  localStorage.setItem("hipatia-prospects", JSON.stringify(prospects));
  if (supabase) {
    const { error } = await supabase.from("prospects").insert([payload]);
    if (error) {
      console.error("No se pudo guardar en Supabase", error);
    }
  }
};
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  const submitBtn = document.getElementById("submitBtn");
  const formSuccess = document.getElementById("formSuccess");
  contactForm.addEventListener("submit", async function(e) {
    e.preventDefault();
    document.querySelectorAll(".form-group").forEach((g) => g.classList.remove("has-error"));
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
    const payload = Object.fromEntries(new FormData(contactForm).entries());
    const endpoint = contactForm.getAttribute("data-endpoint");
    try {
      if (endpoint) {
        await fetch(endpoint, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: new FormData(contactForm)
        });
      }
      await saveProspect(payload);
      contactForm.reset();
      formSuccess.classList.add("visible");
      formSuccess.scrollIntoView({ behavior: "smooth", block: "nearest" });
      setTimeout(() => {
        formSuccess.classList.remove("visible");
      }, 8e3);
    } catch (error) {
      await saveProspect(payload);
      contactForm.reset();
      formSuccess.classList.add("visible");
      formSuccess.scrollIntoView({ behavior: "smooth", block: "nearest" });
      setTimeout(() => {
        formSuccess.classList.remove("visible");
      }, 8e3);
    } finally {
      submitBtn.classList.remove("is-loading");
      submitBtn.disabled = false;
    }
  });
}
["nombre", "email", "programa"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener("input", () => {
      el.closest(".form-group").classList.remove("has-error");
    });
  }
});

const $$Astro = createAstro("https://hipatia.edu");
const $$Layout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Layout;
  const {
    title = "Hipatia \u2014 Forjando las mentes brillantes del ma\xF1ana",
    description = "Institucion educativa comprometida con la excelencia academica, el pensamiento critico y la formacion integral de seres humanos conscientes y responsables."
  } = Astro2.props;
  return renderTemplate`<html lang="es"> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="description"${addAttribute(description, "content")}><title>${title}</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">${renderHead()}</head> <body> ${renderSlot($$result, $$slots["default"])} </body></html>`;
}, "/home/andres/Documentos/freelance/hipatia/src/layouts/Layout.astro", void 0);

export { $$Layout as $ };
