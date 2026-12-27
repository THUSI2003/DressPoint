# Kumudu Dress Point — ICT NVQ Level 5 Web Project

A simple, responsive, multi-page clothing store website built with **plain HTML5, CSS3, and Vanilla JavaScript**. Designed to be easy to read, customize, and explain during an NVQ Level 5 assessment or viva.

## Folder Structure

```
kumudu-dress-point-nvq5/
├── index.html       # Home page (hero banner, featured products, how to order)
├── products.html    # Product catalog (category filters, search, sort, sizes, cart, WhatsApp)
├── about.html       # About page (story, vision, mission, opening hours)
├── contact.html     # Contact page (JS-validated form, store details, Google Map)
├── css/
│   └── style.css    # Responsive stylesheet using Flexbox, Grid, and media queries
├── images/          # Product, hero and about photos (stored locally, so they work offline)
└── js/
    └── script.js    # Navigation toggle, product rendering, cart, WhatsApp, validation
```

## Key Features Demonstrated

- **Semantic HTML5** (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- **Responsive CSS3** (Flexbox navbar, CSS Grid product cards, mobile media queries)
- **JavaScript DOM Manipulation** (dynamic product cards, category filtering, live search, price sorting)
- **LocalStorage Shopping Cart** (sizes, quantity, remove, clear, undo, total calculation) in a native `<dialog>` drawer
- **WhatsApp Ordering** (sends itemized product/cart message directly via `wa.me`)
- **Client-Side Form Validation** (checks name, email format, phone format, and message length), then opens the message in WhatsApp because the site has no server
- **CSS Variables** (all colours and fonts are set once at the top of `style.css`)
- **Accessibility** (labels, keyboard focus styles, skip link, status messages, reduced motion)
- **Transitions and Animations** (page opening, scroll reveal, gliding product filters, cart drawer, all in CSS section 13 plus small helpers in `script.js`)
- **Embedded Google Map** for the Colombo store location

## How to Run

Simply double-click `index.html` to open it in any web browser. No server, Node.js, or installation is required. The fonts (Abhaya Libre and Yaldevi) load from Google Fonts; without internet the site uses Georgia and Segoe UI instead.

## How to Customize

Open `js/script.js` and edit:
- `WHATSAPP_NUMBER` (line 7) with your real WhatsApp number in international format (no `+` or spaces).
- The `products` array to update names, categories, LKR prices, sizes, descriptions, or image paths. Use `sizes: []` for one-size items.

To change the colours, edit the variables at the top of `css/style.css`.

Edit the store address, phone, email, and Google Map embed link directly in `contact.html` and the footer sections.
