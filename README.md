# Kumudu Dress Point — ICT NVQ Level 5 Web Project

A simple, responsive, multi-page clothing store website built with **plain HTML5, CSS3, and Vanilla JavaScript**. Designed to be easy to read, customize, and explain during an NVQ Level 5 assessment or viva.

## Folder Structure

```
kumudu-dress-point-nvq5/
├── index.html       # Home page (hero banner, featured products, highlights)
├── products.html    # Product catalog (category filters, search, cart, WhatsApp)
├── about.html       # About page (story, vision, mission, opening hours)
├── contact.html     # Contact page (JS-validated form, store details, Google Map)
├── css/
│   └── style.css    # Responsive stylesheet using Flexbox, Grid, and media queries
└── js/
    └── script.js    # Navigation toggle, product rendering, cart, WhatsApp, validation
```

## Key Features Demonstrated

- **Semantic HTML5** (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- **Responsive CSS3** (Flexbox navbar, CSS Grid product cards, mobile media queries)
- **JavaScript DOM Manipulation** (dynamic product cards, category filtering, live search)
- **LocalStorage Shopping Cart** (add, increase/decrease quantity, remove, clear, total calculation)
- **WhatsApp Ordering** (sends itemized product/cart message directly via `wa.me`)
- **Client-Side Form Validation** (checks name, email format, phone format, and message length)
- **Embedded Google Map** for the Colombo store location

## How to Run

Simply double-click `index.html` to open it in any web browser. No server, Node.js, or installation is required.

## How to Customize

Open `js/script.js` and edit:
- `WHATSAPP_NUMBER` (line 7) with your real WhatsApp number in international format (no `+` or spaces).
- The `products` array to update names, categories, LKR prices, descriptions, or image links.

Edit the store address, phone, email, and Google Map embed link directly in `contact.html` and the footer sections.
