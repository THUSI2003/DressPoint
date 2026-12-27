/* =====================================================
   Kumudu Dress Point - Simple NVQ Level 5 Web Project
   JavaScript: Navigation, Products, Cart, WhatsApp, Form
   ===================================================== */

// Store WhatsApp number (international format, no '+' or spaces)
const WHATSAPP_NUMBER = "94771234567";

// Product List (8 sample items priced in LKR)
// sizes: leave the list empty [] for items that come in one size
const products = [
    {
        id: 1,
        name: "Ceylon Linen Wrap Dress",
        category: "Women",
        price: 8500,
        featured: true,
        sizes: ["S", "M", "L", "XL"],
        image: "images/linen-wrap-dress.jpg",
        description: "Soft, breathable linen in a long wrap cut."
    },
    {
        id: 2,
        name: "Tailored Linen Shirt",
        category: "Men",
        price: 6200,
        featured: true,
        sizes: ["S", "M", "L", "XL"],
        image: "images/linen-shirt.jpg",
        description: "Classic button-down cotton-linen shirt with a comfortable fit."
    },
    {
        id: 3,
        name: "Handloom Cotton Kurta",
        category: "Ethnic",
        price: 7500,
        featured: true,
        sizes: ["S", "M", "L", "XL"],
        image: "images/handloom-kurta.jpg",
        description: "Traditional Sri Lankan handloom woven kurta with fine finish."
    },
    {
        id: 4,
        name: "Classic Leather Tote Bag",
        category: "Accessories",
        price: 9800,
        featured: true,
        sizes: [],
        image: "images/tote-bag.jpg",
        description: "Roomy tan tote for the office and the weekend."
    },
    {
        id: 5,
        name: "Pleated Wide Trousers",
        category: "Women",
        price: 6800,
        featured: false,
        sizes: ["S", "M", "L", "XL"],
        image: "images/wide-trousers.jpg",
        description: "High-waisted trousers with smooth drape and side pockets."
    },
    {
        id: 6,
        name: "Smart Casual Blazer",
        category: "Men",
        price: 14500,
        featured: false,
        sizes: ["S", "M", "L", "XL"],
        image: "images/blazer.jpg",
        description: "Lightweight blazer designed for warm weather formal occasions."
    },
    {
        id: 7,
        name: "Festive Silk Saree",
        category: "Ethnic",
        price: 19500,
        featured: false,
        sizes: [],
        image: "images/silk-saree.jpg",
        description: "Elegant silk saree with delicate woven border for weddings."
    },
    {
        id: 8,
        name: "Woven Straw Sun Hat",
        category: "Accessories",
        price: 3200,
        featured: false,
        sizes: [],
        image: "images/straw-hat.jpg",
        description: "Lightweight sun hat for weekend trips and the beach."
    }
];

// Active filter state
let activeCategory = "All";
let searchText = "";
let sortOrder = "default";

// Load saved cart from browser localStorage
let cart = loadCart();

// Copy of the cart from before the last remove/clear, used by Undo
let previousCart = null;

let toastTimer = null;

// True when the visitor's device asks for less movement
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Photos fade in once they have loaded, instead of appearing in strips
function fadeInImages() {
    document.querySelectorAll("img").forEach((img) => {
        if (img.complete) return;
        img.classList.add("loading");
        const show = () => img.classList.remove("loading");
        img.addEventListener("load", show, { once: true });
        img.addEventListener("error", show, { once: true });
    });
}

// Content below the first screen rises gently into place, once, when reached.
// The hidden state is added here, so the page is still readable without JavaScript.
function revealOnScroll() {
    if (reduceMotion || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.remove("waiting");
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.15 });

    document.querySelectorAll(".steps li, .fabrics, .statements > div, .visit > *").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) return;
        el.classList.add("reveal", "waiting");
        observer.observe(el);
    });
}

// Redraw the products so that cards glide to their new places.
// Browsers without View Transitions simply redraw straight away.
function renderProductsSmoothly() {
    const grid = document.getElementById("product-grid");
    if (reduceMotion || !document.startViewTransition) {
        renderProducts();
        return;
    }

    grid.classList.add("moving");
    const transition = document.startViewTransition(renderProducts);
    transition.ready.catch(() => {}); // a newer click replaced this one
    transition.finished.finally(() => {
        if (transition === latestTransition) grid.classList.remove("moving");
    });
    latestTransition = transition;
}

let latestTransition = null;

function findProduct(productId) {
    return products.find((item) => item.id === productId);
}

// Read the cart and keep only items (and sizes) we still sell
function loadCart() {
    try {
        const saved = JSON.parse(localStorage.getItem("kdp_nvq5_cart")) || [];
        return saved.filter((item) => {
            const product = findProduct(item.id);
            return product && (product.sizes.length === 0 || product.sizes.includes(item.size));
        });
    } catch (error) {
        return [];
    }
}

// Format numbers as Sri Lankan Rupees
function formatPrice(amount) {
    return "Rs. " + amount.toLocaleString("en-LK");
}

// Example: "Tailored Linen Shirt (size M)"
function itemLabel(product, size) {
    return size ? `${product.name} (size ${size})` : product.name;
}

function whatsAppLink(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Show a small popup message with a shortcut to the cart
function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.innerHTML = `<span>${message}</span>
        <button type="button" class="text-btn" onclick="openCart()">View cart</button>`;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, 5000);
}

function hideToast() {
    const toast = document.getElementById("toast");
    if (toast) toast.classList.remove("show");
}

// Create the size buttons for one product (or a "One size" note)
function createSizePicker(product) {
    if (product.sizes.length === 0) return `<p class="one-size">One size</p>`;

    const options = product.sizes
        .map(
            (size) => `
                <label>
                    <input type="radio" name="size-${product.id}" value="${size}" onchange="clearSizeError(${product.id})">
                    <span>${size}</span>
                </label>`
        )
        .join("");

    return `
        <fieldset class="size-picker">
            <legend>Size</legend>
            <div class="size-options">${options}</div>
            <span id="size-error-${product.id}" class="form-error" role="alert"></span>
        </fieldset>`;
}

// Create HTML for one product card
function createProductCard(product) {
    return `
        <article class="product-card" style="--card: product-${product.id}">
            <div class="product-photo">
                <img src="${product.image}" alt="${product.name}" width="720" height="960" loading="lazy">
            </div>
            <h3>${product.name}</h3>
            <p class="product-desc">${product.description}</p>
            <div class="product-price">${formatPrice(product.price)}</div>
            ${createSizePicker(product)}
            <button type="button" class="btn btn-primary" onclick="addToCart(${product.id})" aria-label="Add ${product.name} to cart">Add to cart</button>
            <button type="button" class="text-btn" onclick="askOnWhatsApp(${product.id})" aria-label="Ask about ${product.name} on WhatsApp">Ask on WhatsApp</button>
        </article>
    `;
}

// Render featured products on index.html
function renderFeaturedProducts() {
    const grid = document.getElementById("featured-grid");
    if (!grid) return;

    const featured = products.filter((item) => item.featured);
    grid.innerHTML = featured.map(createProductCard).join("");
}

// Render all filtered products on products.html
function renderProducts() {
    const grid = document.getElementById("product-grid");
    if (!grid) return;

    const search = searchText.trim().toLowerCase();
    const filtered = products.filter((item) => {
        const matchesCategory = activeCategory === "All" || item.category === activeCategory;
        const searchable = `${item.name} ${item.category} ${item.description}`.toLowerCase();
        return matchesCategory && searchable.includes(search);
    });

    if (sortOrder === "low") filtered.sort((a, b) => a.price - b.price);
    if (sortOrder === "high") filtered.sort((a, b) => b.price - a.price);

    // Highlight the active category button
    document.querySelectorAll(".filter-btn").forEach((btn) => {
        const isActive = btn.dataset.category === activeCategory;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-pressed", isActive);
    });

    document.getElementById("result-count").textContent =
        filtered.length === 1 ? "1 product" : `${filtered.length} products`;

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="empty-message">
                <p>Nothing matches that search. Try another word, or look through everything.</p>
                <button type="button" class="btn btn-primary" onclick="resetFilters()">Show all products</button>
            </div>`;
        return;
    }

    grid.innerHTML = filtered.map(createProductCard).join("");
    fadeInImages();
}

// Change active category filter
function filterCategory(category) {
    activeCategory = category;
    renderProductsSmoothly();
}

// Clear the search and category together
function resetFilters() {
    searchText = "";
    document.getElementById("search-input").value = "";
    filterCategory("All");
}

// Get the size chosen on a product card ("" if none)
function getSelectedSize(productId) {
    const checked = document.querySelector(`input[name="size-${productId}"]:checked`);
    return checked ? checked.value : "";
}

function clearSizeError(productId) {
    document.getElementById(`size-error-${productId}`).textContent = "";
}

// Save cart to localStorage and update UI
function saveAndRenderCart() {
    localStorage.setItem("kdp_nvq5_cart", JSON.stringify(cart));

    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

    // Update Cart button count in navbar
    document.getElementById("cart-count").textContent = totalItems;

    // Update Cart drawer list
    const listEl = document.getElementById("cart-items");
    document.getElementById("cart-footer").hidden = cart.length === 0;
    document.getElementById("cart-total").textContent = formatPrice(getCartTotal());

    if (cart.length === 0) {
        listEl.innerHTML = `
            <div class="empty-message">
                <p>Your cart is empty.</p>
                <a href="products.html" class="btn btn-primary">Browse products</a>
            </div>`;
        return;
    }

    listEl.innerHTML = cart
        .map((item, index) => {
            const product = findProduct(item.id);
            const label = itemLabel(product, item.size);
            return `
            <div class="cart-item">
                <img src="${product.image}" alt="">
                <div class="cart-item-name">
                    ${product.name}
                    ${item.size ? `<span class="cart-item-size">Size ${item.size}</span>` : ""}
                </div>
                <div class="cart-item-price">${formatPrice(product.price * item.qty)}</div>
                <div class="cart-item-controls">
                    <button type="button" class="qty-btn" id="minus-${index}" onclick="changeQty(${index}, -1)" aria-label="One less ${label}">&minus;</button>
                    <span class="qty-value">${item.qty}</span>
                    <button type="button" class="qty-btn" id="plus-${index}" onclick="changeQty(${index}, 1)" aria-label="One more ${label}">+</button>
                    <button type="button" class="text-btn" onclick="removeFromCart(${index})" aria-label="Remove ${label}">Remove</button>
                </div>
            </div>`;
        })
        .join("");
}

function getCartTotal() {
    return cart.reduce((sum, item) => sum + findProduct(item.id).price * item.qty, 0);
}

// Add item to cart (the same product in two sizes makes two cart lines)
function addToCart(productId) {
    const product = findProduct(productId);
    if (!product) return;

    const size = getSelectedSize(productId);
    if (product.sizes.length > 0 && size === "") {
        document.getElementById(`size-error-${productId}`).textContent = "Choose a size first.";
        document.querySelector(`input[name="size-${productId}"]`).focus();
        return;
    }

    const existing = cart.find((item) => item.id === productId && item.size === size);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ id: productId, size: size, qty: 1 });
    }

    hideUndo();
    saveAndRenderCart();
    showToast(`${itemLabel(product, size)} added to cart.`);

    // Bounce the number on the cart button so the change is noticed
    if (!reduceMotion) {
        document.getElementById("cart-count").animate(
            [{ transform: "scale(1)" }, { transform: "scale(1.45)" }, { transform: "scale(1)" }],
            { duration: 350, easing: "ease-out" }
        );
    }
}

// Increase or decrease quantity
function changeQty(index, amount) {
    if (cart[index].qty + amount <= 0) {
        removeFromCart(index);
        return;
    }

    hideUndo();
    cart[index].qty += amount;
    saveAndRenderCart();

    // The list was redrawn, so put keyboard focus back on the same button
    document.getElementById(`${amount > 0 ? "plus" : "minus"}-${index}`).focus();
}

// Remove item from cart
function removeFromCart(index) {
    const product = findProduct(cart[index].id);
    previousCart = [...cart];
    cart.splice(index, 1);
    saveAndRenderCart();
    showUndo(`${product.name} removed.`);
}

// Clear entire cart
function clearCart() {
    previousCart = [...cart];
    cart = [];
    saveAndRenderCart();
    showUndo("Cart cleared.");
}

// Undo bar inside the cart drawer
function showUndo(message) {
    const undoEl = document.getElementById("cart-undo");
    undoEl.innerHTML = `<span>${message}</span>
        <button type="button" class="text-btn" onclick="undoCart()">Undo</button>`;
    undoEl.querySelector("button").focus();
}

function hideUndo() {
    previousCart = null;
    document.getElementById("cart-undo").innerHTML = "";
}

function undoCart() {
    if (previousCart) cart = previousCart;
    hideUndo();
    saveAndRenderCart();
    document.querySelector(".close-btn").focus();
}

// Open and close Cart drawer
function openCart() {
    hideToast();
    hideUndo();
    document.getElementById("cart-modal").showModal();
}

function closeCart() {
    document.getElementById("cart-modal").close();
}

// Ask about a single product via WhatsApp
function askOnWhatsApp(productId) {
    const product = findProduct(productId);
    const label = itemLabel(product, getSelectedSize(productId));
    const message = `Hello Kumudu Dress Point! I'm interested in: ${label}, ${formatPrice(product.price)}.`;
    window.open(whatsAppLink(message), "_blank", "noopener,noreferrer");
}

// Send cart order via WhatsApp
function orderCartOnWhatsApp() {
    if (cart.length === 0) return;

    let message = "Hello Kumudu Dress Point! I would like to order:\n\n";
    cart.forEach((item, i) => {
        const product = findProduct(item.id);
        message += `${i + 1}. ${itemLabel(product, item.size)} x ${item.qty} = ${formatPrice(product.price * item.qty)}\n`;
    });
    message += `\nTotal: ${formatPrice(getCartTotal())}`;

    window.open(whatsAppLink(message), "_blank", "noopener,noreferrer");
}

// Contact form rules: each returns an error message, or "" if the value is fine
const formRules = {
    name: (value) => (value.length < 3 ? "Enter your full name (at least 3 letters)." : ""),
    email: (value) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "" : "Enter an email address like name@example.com.",
    phone: (value) =>
        value === "" || /^[0-9+\s-]{9,15}$/.test(value) ? "" : "Enter a phone number like 077 123 4567.",
    message: (value) => (value.length < 10 ? "Write a little more (at least 10 characters)." : "")
};

// Check one field and show or clear its error
function validateField(fieldId) {
    const input = document.getElementById(fieldId);
    const error = formRules[fieldId](input.value.trim());
    document.getElementById(`${fieldId}-error`).textContent = error;
    input.setAttribute("aria-invalid", error !== "");
    return error === "";
}

// Contact form validation (contact.html)
function validateContactForm(event) {
    event.preventDefault();

    const invalidFields = Object.keys(formRules).filter((fieldId) => !validateField(fieldId));
    const successBox = document.getElementById("form-success");
    successBox.style.display = "none";

    // Take the user to the first problem
    if (invalidFields.length > 0) {
        document.getElementById(invalidFields[0]).focus();
        return;
    }

    const value = (fieldId) => document.getElementById(fieldId).value.trim();
    let message = `Hello Kumudu Dress Point!\n\n${value("message")}\n\n${value("name")}\n${value("email")}`;
    if (value("phone")) message += `\n${value("phone")}`;

    // This site has no server, so WhatsApp delivers the message.
    // The form is not cleared, in case the user needs to try again.
    const link = whatsAppLink(message);
    window.open(link, "_blank", "noopener,noreferrer");
    successBox.innerHTML = `Press send in WhatsApp to finish. If it did not open,
        <a href="${link}" target="_blank" rel="noopener noreferrer">open WhatsApp here</a>.`;
    successBox.style.display = "block";
}

// Run when page finishes loading
document.addEventListener("DOMContentLoaded", () => {
    // Links such as products.html?category=Men or ?search=linen open with that filter on
    const params = new URLSearchParams(window.location.search);
    const category = params.get("category");
    if (products.some((item) => item.category === category)) activeCategory = category;

    const searchInput = document.getElementById("search-input");
    if (searchInput && params.get("search")) {
        searchText = params.get("search");
        searchInput.value = searchText;
    }

    renderFeaturedProducts();
    renderProducts();
    saveAndRenderCart();
    fadeInImages();
    revealOnScroll();

    // Mobile menu toggle
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "Close" : "Menu";
    });

    // Search and sort listeners on products page
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            searchText = e.target.value;
            renderProducts();
        });
        document.getElementById("sort-select").addEventListener("change", (e) => {
            sortOrder = e.target.value;
            renderProductsSmoothly();
        });
    }

    // Contact form listeners
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", validateContactForm);

        // Once a field shows an error, re-check it as the user types
        Object.keys(formRules).forEach((fieldId) => {
            const input = document.getElementById(fieldId);
            input.addEventListener("input", () => {
                if (input.getAttribute("aria-invalid") === "true") validateField(fieldId);
            });
        });
    }

    // Close cart when clicking the dark area outside the drawer
    const cartModal = document.getElementById("cart-modal");
    cartModal.addEventListener("click", (e) => {
        if (e.target === cartModal) closeCart();
    });
});
