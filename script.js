/* ══════════════════════════════════════════════════════════════
   TIRAMISU CUPS — site behaviour
   ⚠️  EDIT THE CONFIG BELOW: phone number, flavours, prices
   ══════════════════════════════════════════════════════════════ */

const CONFIG = {
  // WhatsApp number in international format, digits only (92 = Pakistan, no + or 0)
  whatsapp: "923001234567",
  currency: "Rs.",
  minCups: 2,

  /* Your menu. Add, remove or reorder freely — the menu section in index.html
     shows the flavours, and this list drives the order form, totals and the
     WhatsApp message. `swatch` is the little colour dot in the form. */
  flavours: [
    { id: "chocolate", name: "Chocolate Cup",     price: 450, swatch: ["#5B2B12", "#2F1509"] },
    { id: "coconut",   name: "Coconut Cup",       price: 450, swatch: ["#FBF1DF", "#D9BC90"] },
    { id: "espresso",  name: "Espresso Classic",  price: 450, swatch: ["#6B4226", "#3A2113"] },
    { id: "hazelnut",  name: "Hazelnut Praline",  price: 500, swatch: ["#A9764A", "#5E3E22"] },
    { id: "mango",     name: "Mango Cup",         price: 500, swatch: ["#F7C86A", "#E29A2B"] },
    { id: "pistachio", name: "Pistachio Rose",    price: 550, swatch: ["#B7CB8A", "#7E9B52"] }
  ]
};

/* ── helpers ─────────────────────────────────────────────────── */
const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const money = (n) => CONFIG.currency + " " + n.toLocaleString("en-US");

const waUrl = (text) =>
  "https://wa.me/" + CONFIG.whatsapp + (text ? "?text=" + encodeURIComponent(text) : "");

const DEFAULT_WA_TEXT =
  "Hi Tiramisu Cups! 👋 I'd like to order some tiramisu cups. Could you share availability and delivery details?";

/* ── header state ────────────────────────────────────────────── */
const head = $("#siteHead");
const onScroll = () => head.classList.toggle("is-stuck", window.scrollY > 12);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* ── mobile navigation ───────────────────────────────────────── */
const burger = $("#burger");
const mobileNav = $("#mobileNav");

const closeNav = () => {
  mobileNav.classList.remove("open");
  burger.setAttribute("aria-expanded", "false");
  burger.setAttribute("aria-label", "Open menu");
};

burger.addEventListener("click", () => {
  const open = !mobileNav.classList.contains("open");
  mobileNav.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});

$$("a", mobileNav).forEach((a) => a.addEventListener("click", closeNav));
window.addEventListener("keydown", (e) => { if (e.key === "Escape") closeNav(); });
window.addEventListener("resize", () => { if (window.innerWidth > 960) closeNav(); });

/* ── scroll reveal ───────────────────────────────────────────── */
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
  );
  $$(".reveal").forEach((el) => io.observe(el));
} else {
  $$(".reveal").forEach((el) => el.classList.add("is-in"));
}

/* ── scroll spy for nav ──────────────────────────────────────── */
const navLinks = $$(".nav a");
const spyTargets = navLinks
  .map((a) => ({ a, el: document.querySelector(a.getAttribute("href")) }))
  .filter((t) => t.el);

if ("IntersectionObserver" in window && spyTargets.length) {
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const match = spyTargets.find((t) => t.el === entry.target);
        if (!match) return;
        navLinks.forEach((l) => l.removeAttribute("aria-current"));
        match.a.setAttribute("aria-current", "true");
      });
    },
    { rootMargin: "-45% 0px -45% 0px" }
  );
  spyTargets.forEach((t) => spy.observe(t.el));
}

/* ── order form ──────────────────────────────────────────────── */
const form    = $("#orderForm");
const qtyList = $("#qtyList");
const totalEl = $("#totalValue");
const errorEl = $("#formError");
const fName   = $("#fName");
const fPhone  = $("#fPhone");
const fArea   = $("#fArea");
const fDate   = $("#fDate");
const fNotes  = $("#fNotes");

const inputs = new Map(); // flavour id → number input

const readQty = (input) => {
  const n = parseInt(input.value, 10);
  return Number.isFinite(n) && n > 0 ? Math.min(n, 50) : 0;
};

const flavourById = (id) => CONFIG.flavours.find((f) => f.id === id);

const getTotal = () =>
  CONFIG.flavours.reduce((sum, f) => {
    const input = inputs.get(f.id);
    return sum + (input ? readQty(input) * f.price : 0);
  }, 0);

const getCupCount = () =>
  CONFIG.flavours.reduce((sum, f) => {
    const input = inputs.get(f.id);
    return sum + (input ? readQty(input) : 0);
  }, 0);

function updateTotal() {
  const total = getTotal();
  totalEl.textContent = money(total);
  totalEl.style.color = total > 0 ? "" : "var(--muted)";
}

function buildQtyRows() {
  CONFIG.flavours.forEach((f) => {
    const row = document.createElement("div");
    row.className = "qty-item";
    row.innerHTML = `
      <div class="qty-label">
        <span class="qty-swatch" aria-hidden="true" style="background:linear-gradient(160deg, ${f.swatch[0]}, ${f.swatch[1]})"></span>
        <span>${f.name}<small>${money(f.price)}</small></span>
      </div>
      <div class="stepper">
        <button type="button" class="step-down" aria-label="Remove one ${f.name}">−</button>
        <input type="number" id="qty-${f.id}" data-flavour="${f.id}" value="0" min="0" max="50" step="1" inputmode="numeric" aria-label="${f.name} quantity">
        <button type="button" class="step-up" aria-label="Add one ${f.name}">+</button>
      </div>`;

    qtyList.appendChild(row);

    const input = $("input", row);
    inputs.set(f.id, input);

    input.addEventListener("input", () => {
      input.value = input.value.replace(/[^\d]/g, "");
      updateTotal();
    });

    const clamp = () => {
      const n = parseInt(input.value, 10);
      input.value = Number.isFinite(n) ? Math.max(0, Math.min(n, 50)) : 0;
      updateTotal();
    };
    input.addEventListener("change", clamp);
    input.addEventListener("blur", clamp);

    $(".step-up", row).addEventListener("click", () => {
      input.value = Math.min(readQty(input) + 1, 50);
      updateTotal();
    });
    $(".step-down", row).addEventListener("click", () => {
      input.value = Math.max(readQty(input) - 1, 0);
      updateTotal();
    });
  });
}

/* "Order this" buttons on the flavour cards */
function highlight(flavourId) {
  const input = inputs.get(flavourId);
  if (!input) return;
  const box = input.closest(".qty-item");
  box.classList.add("is-highlighted");
  setTimeout(() => box.classList.remove("is-highlighted"), 1600);
}

$$(".add-order").forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.dataset.flavour;
    const input = inputs.get(id);
    if (!input) return;

    input.value = Math.min(readQty(input) + 1, 50);
    updateTotal();
    highlight(id);

    document.querySelector("#order").scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

const markInvalid = (el, invalid) => el.classList.toggle("invalid", invalid);

function showError(msg) {
  errorEl.textContent = msg;
  errorEl.hidden = false;
}

function clearError() {
  errorEl.hidden = true;
  errorEl.textContent = "";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  clearError();

  const cups = getCupCount();
  const firstInput = inputs.get(CONFIG.flavours[0].id);

  if (cups === 0) {
    showError("Please choose at least one cup before sending your order.");
    if (firstInput) firstInput.focus();
    return;
  }

  if (cups < CONFIG.minCups) {
    showError(`Our minimum order is ${CONFIG.minCups} cups — add one more to continue.`);
    if (firstInput) firstInput.focus();
    return;
  }

  const name  = fName.value.trim();
  const phone = fPhone.value.trim();
  const area  = fArea.value.trim();

  markInvalid(fName, !name);
  markInvalid(fPhone, !phone);
  markInvalid(fArea, !area);

  if (!name || !phone || !area) {
    showError("Please add your name, WhatsApp number and delivery area.");
    (!name ? fName : !phone ? fPhone : fArea).focus();
    return;
  }

  const lines = ["Hi Tiramisu Cups! 🍫🥥 I'd like to order:", ""];

  CONFIG.flavours.forEach((f) => {
    const qty = readQty(inputs.get(f.id));
    if (!qty) return;
    lines.push(`• ${f.name} × ${qty} — ${money(qty * f.price)}`);
  });

  lines.push("", `Total: ${money(getTotal())} (${cups} cups)`, "");
  lines.push(`Name: ${name}`);
  lines.push(`WhatsApp: ${phone}`);
  lines.push(`Delivery area: ${area}`);

  if (fDate.value) {
    const d = new Date(fDate.value + "T00:00:00");
    lines.push(
      "Needed by: " +
        d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" })
    );
  }
  if (fNotes.value.trim()) lines.push(`Notes: ${fNotes.value.trim()}`);
  lines.push("", "Sent from the website 🙂");

  window.open(waUrl(lines.join("\n")), "_blank", "noopener");
});

[fName, fPhone, fArea].forEach((el) =>
  el.addEventListener("input", () => markInvalid(el, false))
);

/* ── wire every WhatsApp link ────────────────────────────────── */
const directUrl = waUrl(DEFAULT_WA_TEXT);
["#waFloat", "#waDirect", "#waFooter", "#waFooter2"].forEach((sel) => {
  const el = $(sel);
  if (!el) return;
  el.href = directUrl;
  el.target = "_blank";
  el.rel = "noopener";
});

/* ── footer year ─────────────────────────────────────────────── */
$("#year").textContent = new Date().getFullYear();

/* ── boot ────────────────────────────────────────────────────── */
buildQtyRows();

if (fDate && !fDate.value) {
  const t = new Date();
  t.setDate(t.getDate() + 1);
  fDate.value = t.toISOString().slice(0, 10);
}

updateTotal();
