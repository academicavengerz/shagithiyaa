/* =========================================================
   Shagithya Portfolio — script.js
   Edit SITE_CONFIG and SKILLS below to personalise the site.
   ========================================================= */

const SITE_CONFIG = {
  // Messages from the contact form open in the visitor's email app, addressed here.
  email: "your.email@example.com",
};

// Add, remove or rename skills. "icon" is any Lucide icon name (https://lucide.dev/icons).
const SKILLS = [
  { name: "English Communication", icon: "message-circle" },
  { name: "Computer Literacy", icon: "monitor" },
  { name: "Microsoft Office", icon: "file-text" },
  { name: "Basic IT Knowledge", icon: "cpu" },
  { name: "Teamwork", icon: "users" },
  { name: "Time Management", icon: "clock" },
  { name: "Communication Skills", icon: "mic" },
  { name: "Willingness to Learn", icon: "lightbulb" },
];

document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  renderSkills();
  refreshIcons();
  initNav();
  initReveal();
  initScrollSpy();
  initToTop();
  initForm();
});

function refreshIcons() {
  if (window.lucide) window.lucide.createIcons();
}
// Icons load deferred; run again once everything is ready.
window.addEventListener("load", refreshIcons);

/* ---------- Skills ---------- */
function renderSkills() {
  const grid = document.getElementById("skillsGrid");
  grid.innerHTML = SKILLS.map(
    (s, i) => `
      <li class="skill reveal" style="--delay:${(i % 4) * 0.08}s">
        <span class="card__icon"><i data-lucide="${s.icon}"></i></span>
        <span>${s.name}</span>
      </li>`
  ).join("");
}

/* ---------- Navigation ---------- */
function initNav() {
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");

  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const setOpen = (open) => {
    links.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  toggle.addEventListener("click", () => setOpen(!links.classList.contains("is-open")));
  links.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
}

/* ---------- Scroll reveal ---------- */
function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
    }),
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  items.forEach((el) => io.observe(el));
}

/* ---------- Active link highlight ---------- */
function initScrollSpy() {
  const links = [...document.querySelectorAll('.nav__links a[href^="#"]')];
  const map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
  const sections = [...map.keys()].map((id) => document.getElementById(id)).filter(Boolean);
  if (!("IntersectionObserver" in window)) return;

  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((a) => a.classList.remove("is-active"));
        const link = map.get(e.target.id);
        if (link && !link.classList.contains("nav__cta")) link.classList.add("is-active");
      }
    }),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => io.observe(s));
}

/* ---------- Back to top ---------- */
function initToTop() {
  const btn = document.getElementById("toTop");
  window.addEventListener("scroll", () => btn.classList.toggle("is-visible", window.scrollY > 600), { passive: true });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

/* ---------- Contact form ---------- */
function initForm() {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  const validators = {
    name: (v) => (v.trim().length >= 2 ? "" : "Please enter your name."),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "Please enter a valid email."),
    subject: (v) => (v.trim().length >= 3 ? "" : "Please add a subject."),
    message: (v) => (v.trim().length >= 10 ? "" : "Message should be at least 10 characters."),
  };

  const check = (input) => {
    const msg = validators[input.name](input.value);
    const field = input.closest(".field");
    field.classList.toggle("has-error", !!msg);
    field.querySelector(".field__error").textContent = msg;
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    return !msg;
  };

  form.querySelectorAll("input, textarea").forEach((el) => {
    el.addEventListener("blur", () => check(el));
    el.addEventListener("input", () => { if (el.closest(".field").classList.contains("has-error")) check(el); });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const inputs = [...form.querySelectorAll("input, textarea")];
    const valid = inputs.map(check).every(Boolean);
    if (!valid) { status.textContent = "Please fix the highlighted fields."; return; }

    const data = Object.fromEntries(new FormData(form));
    const body = `${data.message}\n\n— ${data.name} (${data.email})`;
    window.location.href =
      `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;

    status.textContent = "Thank you! Your email app should open with your message ready to send.";
    form.reset();
  });
}
