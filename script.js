/* Dil Se Falooda — script.js
   Mobile menu, scroll reveal, FAQ accordion, booking form validation. */

// ---------- Mobile menu ----------
const menuToggle = document.getElementById("menu-toggle");
const siteNav = document.getElementById("site-nav");

menuToggle.addEventListener("click", () => {
  const open = siteNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});

// Close the mobile menu when a nav link is tapped
siteNav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    siteNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

// ---------- Scroll reveal ----------
const revealEls = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("in-view"));
}

// ---------- FAQ: close other items when one opens ----------
const faqItems = document.querySelectorAll(".faq-list details");

faqItems.forEach((item) => {
  item.addEventListener("toggle", () => {
    if (item.open) {
      faqItems.forEach((other) => {
        if (other !== item) other.open = false;
      });
    }
  });
});

// ---------- Booking form ----------
// Formspree endpoint (free plan — 50 submissions/month). If this is ever
// emptied the form falls back to DEMO MODE: it validates and shows the
// thank-you message but does NOT send the submission anywhere.
const FORM_ENDPOINT = "https://formspree.io/f/xbdepjqr";

const form = document.getElementById("booking-form");
const successPanel = document.getElementById("form-success");
const formAlert = document.getElementById("form-alert");

// With JS running, our validation handles UX; without JS, the browser's
// native validation + the form's action attribute still reach Formspree.
form.setAttribute("novalidate", "");

const friendlyErrors = {
  name: "We'd love to know your name!",
  phone: "A phone number helps us reach you quickly.",
  email: "Please share a valid email so we can send your quote.",
  "event-date": "When's the big day?",
  "event-type": "Tell us what you're celebrating.",
  "guest-count": "Roughly how many guests will we be serving?",
  location: "Where should the cart roll up to?",
};

function setError(field, message) {
  const wrapper = field.closest(".form-field");
  wrapper.classList.toggle("invalid", Boolean(message));
  const msgEl = wrapper.querySelector(".error-msg");
  if (msgEl) msgEl.textContent = message || "";
}

function validateField(field) {
  const value = field.value.trim();

  if (field.required && !value) {
    setError(field, friendlyErrors[field.name] || "This one's required.");
    return false;
  }

  if (field.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    setError(field, "That email doesn't look quite right.");
    return false;
  }

  if (field.type === "tel" && value && value.replace(/\D/g, "").length < 7) {
    setError(field, "That phone number looks a little short.");
    return false;
  }

  if (field.type === "date" && value) {
    const picked = new Date(value + "T00:00:00");
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (picked < today) {
      setError(field, "We can't travel back in time — pick an upcoming date.");
      return false;
    }
  }

  if (field.type === "number" && value && Number(value) < 1) {
    setError(field, "Even one guest deserves falooda — enter at least 1.");
    return false;
  }

  setError(field, "");
  return true;
}

// Only visible, labeled fields — excludes Formspree's hidden _subject and
// _gotcha honeypot inputs, which must never be validated or flagged.
const fields = form.querySelectorAll(
  ".form-field input, .form-field select, .form-field textarea"
);

fields.forEach((field) => {
  field.addEventListener("blur", () => validateField(field));
  field.addEventListener("input", () => {
    if (field.closest(".form-field").classList.contains("invalid")) {
      validateField(field);
    }
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let allValid = true;
  let firstInvalid = null;

  fields.forEach((field) => {
    const valid = validateField(field);
    if (!valid) {
      allValid = false;
      if (!firstInvalid) firstInvalid = field;
    }
  });

  if (!allValid) {
    firstInvalid.focus();
    return;
  }

  if (!FORM_ENDPOINT) {
    console.warn(
      "Dil Se Falooda: FORM_ENDPOINT is not set in script.js — booking was NOT sent anywhere (demo mode)."
    );
    showSuccess();
    return;
  }

  const submitBtn = form.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  submitBtn.textContent = "Sending…";
  formAlert.hidden = true;

  fetch(FORM_ENDPOINT, {
    method: "POST",
    body: new FormData(form),
    headers: { Accept: "application/json" },
  })
    .then((res) => {
      if (!res.ok) throw new Error("Submission failed: " + res.status);
      showSuccess();
    })
    .catch(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Booking Request";
      formAlert.hidden = false;
      formAlert.scrollIntoView({ behavior: "smooth", block: "center" });
    });
});

function showSuccess() {
  form.hidden = true;
  successPanel.hidden = false;
  successPanel.scrollIntoView({ behavior: "smooth", block: "center" });
}

// ---------- Footer year ----------
document.getElementById("year").textContent = new Date().getFullYear();
