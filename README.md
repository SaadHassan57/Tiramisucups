# Tiramisu Cups — website

A single-page brand site for the **Tiramisu Cups** dessert business: hero, a six-flavour
signature menu, brand story, reviews, an order builder that sends straight to WhatsApp,
and an FAQ.

No build step, no dependencies — just three files plus images. Open `index.html` in any
browser to view it.

```
tiramisu-cups/
├── index.html      ← all page content (menu cards live here)
├── styles.css      ← colours, typography, layout, flavour palettes
├── script.js       ← CONFIG (phone, flavours, prices), order form, animations
└── assets/
    ├── logo.jpg      ← logo (nav, story, footer, favicon source)
    ├── products.jpg  ← product poster (hero)
    ├── favicon.png   ← browser tab icon
    └── icon-180.png  ← phone home-screen icon
```

---

## 1. Change your WhatsApp number first ⚠️

Open `script.js` and edit the block at the top:

```js
const CONFIG = {
  whatsapp: "923001234567",   // ← YOUR number: country code + number, digits only
  currency: "Rs.",
  minCups: 2,
  flavours: [ ... ]
};
```

`923001234567` is a **placeholder**. Use international format without `+`, spaces or a
leading `0` — e.g. `923001234567` for `0300 1234567`.

Every WhatsApp button (floating button, hero, footer, order form) uses this value, so you
only change it in one place.

## 2. The menu (six signature flavours)

| # | Flavour | Price |
| --- | --- | --- |
| 1 | Chocolate Cup — dark cocoa · espresso sponge · mascarpone | Rs. 450 |
| 2 | Coconut Cup — toasted coconut · vanilla sponge · mascarpone | Rs. 450 |
| 3 | Espresso Classic — espresso sponge · mascarpone · cocoa dust | Rs. 450 |
| 4 | Hazelnut Praline — hazelnut cream · praline crunch · mascarpone | Rs. 500 |
| 5 | Mango Cup — chaunsa mango · vanilla sponge · mascarpone | Rs. 500 |
| 6 | Pistachio Rose — pistachio cream · rose petals · soft sponge | Rs. 550 |

Two places describe the menu, and they must agree on the **`id`**:

1. **`index.html`** → the `.flavour-card` blocks in the Menu section (what visitors read:
   kicker, name, three ingredients, price, `data-flavour="id"`).
2. **`script.js` → `CONFIG.flavours`** → drives the order form rows, the running total,
   the minimum-order check and the WhatsApp message text.

**Add a flavour:** copy one `.flavour-card` block in `index.html`, change the text and
`data-flavour`, then add a matching line to `CONFIG.flavours`:

```js
{ id: "biscoff", name: "Biscoff Cup", price: 500, swatch: ["#D8A25B", "#8A5124"] }
```

Use a new `pal-*` class on the card (copy an existing one in `styles.css` and change the
six `--c1 … --c6` colours) to give it its own layer band. **Remove a flavour:** delete the
card block and its line in `CONFIG.flavours`.

## 3. Other things to personalise

| What | Where |
| --- | --- |
| Prices | `index.html` (cards) **and** `script.js` (totals) — keep them equal |
| Phone number in the footer | `index.html` — footer "Say hello" column (**still the placeholder +92 300 1234567**) |
| Email | already set to **tiramisucup55@gmail.com** — footer "Say hello" + the "Prefer email?" line in the Order section |
| Reviews / names | `index.html` — "Kind Words" section (currently sample text) |
| FAQ answers (delivery, payment, storage) | `index.html` — "Questions, answered" section |
| Social links | already linked — Instagram **@tiramisucups1** (footer link + scannable QR), TikTok **@tiramisucups1**, Facebook (**Tiramisu Cups** page). QR image: `assets/instagram-qr.png` |
| Hero poster | `assets/products.jpg` — swap the file, keep the name |

## 4. Publish it (free, ~2 minutes)

**Netlify Drop** — easiest
1. Go to <https://app.netlify.com/drop>
2. Drag the whole `tiramisu-cups` folder onto the page
3. You get a live link like `tiramisu-cups.netlify.app` → rename it in Site settings

**GitHub Pages** — if you want the code hosted
1. Create a repo, upload the folder contents
2. Settings → Pages → Branch `main`, folder `/root`
3. Live at `https://<user>.github.io/<repo>/`

**Your own domain** — point it at Netlify/Vercel and add it in their dashboard.

> After publishing, replace the relative `og:image` in `index.html` with the full URL
> (`https://yourdomain.com/assets/products.jpg`) so WhatsApp/Facebook link previews show
> the product photo.

## 5. Notes

- Fonts (Playfair Display, Great Vibes, Inter) load from Google Fonts. Without internet the
  page falls back to Georgia / system fonts and still looks fine.
- The layout is responsive from ~360px phones up to wide desktops.
- The order form does **not** store anything — it only opens WhatsApp with the order
  pre-filled. Nothing is sent until the customer taps send.
- `assets/products.jpg` was provided at 1254×1254. If you can export the original design at
  2000px+ and re-save it as `assets/products.jpg`, the hero will stay sharp on 4K screens.

---

## Roman Urdu quick start

1. `script.js` kholein aur `whatsapp: "923001234567"` mein apna number likhein
   (`+` ya `0` ke baghair, jaise `0300 1234567` → `923001234567`). Footer ka
   `+92 300 1234567` bhi `index.html` mein badal lein.
2. Flavours, prices aur ingredient list `index.html` ke menu cards mein edit karein —
   aur wahi price `script.js` ke `CONFIG.flavours` mein bhi update karein.
3. Email **tiramisucup55@gmail.com** already lagi hui hai (footer + Order section).
4. Website dekhne ke liye `index.html` par double-click karein.
5. Live karne ke liye poora folder <https://app.netlify.com/drop> par drag kar dein.
