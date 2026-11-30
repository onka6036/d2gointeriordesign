"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

function closeMenu() {
  if (!menuToggle || !navigation) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.querySelector(".sr-only").textContent = "Open navigation menu";
  navigation.classList.remove("is-open");
}

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    menuToggle.querySelector(".sr-only").textContent = expanded ? "Open navigation menu" : "Close navigation menu";
    navigation.classList.toggle("is-open", !expanded);
  });
  navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

const filterButtons = document.querySelectorAll(".filter-button");
const portfolioItems = document.querySelectorAll(".portfolio-item");
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    portfolioItems.forEach((item) => {
      item.hidden = filter !== "all" && item.dataset.category !== filter;
    });
  });
});

const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const lightboxCaption = document.querySelector(".lightbox-caption");
const lightboxClose = document.querySelector(".lightbox-close");
let lastFocusedPortfolioItem = null;

portfolioItems.forEach((item) => {
  if (lightbox && lightboxImage && lightboxCaption) {
    item.addEventListener("click", () => {
      lastFocusedPortfolioItem = item;
      lightboxImage.src = item.dataset.image;
      lightboxImage.alt = item.querySelector("img").alt;
      lightboxCaption.textContent = item.dataset.caption;
      if (typeof lightbox.showModal === "function") lightbox.showModal();
    });
  }
});

function closeLightbox() {
  if (lightbox && lightbox.open) lightbox.close();
}

if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
if (lightbox) {
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  lightbox.addEventListener("close", () => {
    if (lastFocusedPortfolioItem) lastFocusedPortfolioItem.focus();
  });
}

const enquiryForm = document.querySelector("#enquiry-form");
const formStatus = document.querySelector("#form-status");
const validationRules = [
  { field: document.querySelector("#name"), error: document.querySelector("#name-error"), message: "Please enter your name (at least 2 characters)." },
  { field: document.querySelector("#email"), error: document.querySelector("#email-error"), message: "Please enter a valid email address." },
  { field: document.querySelector("#message"), error: document.querySelector("#message-error"), message: "Please add a little more detail (at least 10 characters)." }
];

function validateField(field, errorElement, message) {
  const valid = field.checkValidity() && field.value.trim().length >= Number(field.minLength || 0);
  field.setAttribute("aria-invalid", String(!valid));
  errorElement.textContent = valid ? "" : message;
  return valid;
}

validationRules.forEach(({ field, error, message }) => {
  if (!field || !error) return;
  field.addEventListener("blur", () => validateField(field, error, message));
  field.addEventListener("input", () => {
    if (field.getAttribute("aria-invalid") === "true") validateField(field, error, message);
  });
});

if (enquiryForm && formStatus) {
  enquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "";
    const isValid = validationRules.map(({ field, error, message }) => {
      if (!field || !error) return true;
      return validateField(field, error, message);
    }).every(Boolean);
    if (!isValid) {
      const invalid = validationRules.find(({ field }) => field && field.getAttribute("aria-invalid") === "true");
      if (invalid) invalid.field.focus();
      formStatus.textContent = "Please review the highlighted fields.";
      return;
    }
    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const service = document.querySelector("#service").value || "Not specified";
    const message = document.querySelector("#message").value.trim();
    const subject = encodeURIComponent(`Interior Design Enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nService: ${service}\n\nProject details:\n${message}`
    );
    formStatus.textContent = "Opening your email application...";
    window.location.href = `mailto:info@d2gointeriordesign.biz?subject=${subject}&body=${body}`;
  });
}

const yearElement = document.querySelector("#current-year");
if (yearElement) yearElement.textContent = String(new Date().getFullYear());
