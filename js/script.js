/* =====================================================
   Kumudu Dress Point - Simple NVQ Level 5 Web Project
   JavaScript: Navigation, Products, Cart, WhatsApp, Form
   ===================================================== */

// Store WhatsApp number (international format, no '+' or spaces)
const WHATSAPP_NUMBER = "94771234567";

// Product List (8 sample items priced in LKR)
const products = [
    {
        id: 1,
        name: "Ceylon Linen Wrap Dress",
        category: "Women",
        price: 8500,
        featured: true,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80",
        description: "Soft breathable linen midi dress ideal for everyday wear."
    },
    {
        id: 2,
        name: "Tailored Linen Shirt",
        category: "Men",
        price: 6200,
        featured: true,
        image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80",
        description: "Classic button-down cotton-linen shirt with a comfortable fit."
    },
    {
        id: 3,
        name: "Handloom Cotton Kurta",
        category: "Ethnic",
        price: 7500,
        featured: true,
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80",
        description: "Traditional Sri Lankan handloom woven kurta with fine finish."
    },
    {
        id: 4,
        name: "Classic Leather Tote Bag",
        category: "Accessories",
        price: 9800,
        featured: true,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80",
        description: "Spacious tan tote bag crafted for daily office and casual use."
    },
    {
        id: 5,
        name: "Pleated Wide Trousers",
        category: "Women",
        price: 6800,
        featured: false,
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=600&q=80",
        description: "High-waisted trousers with smooth drape and side pockets."
    },
    {
        id: 6,
        name: "Smart Casual Blazer",
        category: "Men",
        price: 14500,
        featured: false,
        image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80",
        description: "Lightweight blazer designed for warm weather formal occasions."
    },
    {
        id: 7,
        name: "Festive Silk Saree",
        category: "Ethnic",
        price: 19500,
        featured: false,
        image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=600&q=80",
        description: "Elegant silk saree with delicate woven border for weddings."
    },
    {
        id: 8,
        name: "Woven Straw Sun Hat",
        category: "Accessories",
        price: 3200,
        featured: false,
        image: "https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=600&q=80",
        description: "Lightweight sun hat suitable for weekend trips and beachwear."
    }
];

// Active filter state
let activeCategory = "All";
let searchText = "";

// Load saved cart from browser localStorage
let cart = JSON.parse(localStorage.getItem("kdp_nvq5_cart") || "[]");

// Format numbers as Sri Lankan Rupees
function formatPrice(amount) {
    return "Rs. " + amount.toLocaleString("en-LK");
}

// Show a small popup message
function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => {
        toast.classList.remove("show");
    }, 2200);
}

// Fallback placeholder if an image fails to load offline
function imgFallback(img) {
    img.onerror = null;
    img.src = "https://placehold.co/600x400/F1EAE0/9A5538?text=Kumudu+Dress+Point";
}

// Create HTML for one product card
function createProductCard(product) {
    const waText = encodeURIComponent(
        `Hello Kumudu Dress Point! I want to order: ${product.name} (${formatPrice(product.price)}).`
    );

    return `
        <article class="product-card">
            <img src="${product.image}" alt="${product.name}" onerror="imgFallback(this)">
            <div class="product-body">
                <span class="product-category">${product.category}</span>
                <h3>${product.name}</h3>
                <p class="product-desc">${product.description}</p>
                <div class="product-price">${formatPrice(product.price)}</div>
                <div class="product-actions">
                    <button type="button" class="btn btn-dark" onclick="addToCart(${product.id})">Add to Cart</button>
                    <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${waText}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">WhatsApp</a>
                </div>
            </div>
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

    const filtered = products.filter((item) => {
        const matchesCategory = activeCategory === "All" || item.category === activeCategory;
        const matchesSearch = item.name.toLowerCase().includes(searchText.toLowerCase()) ||
                              item.category.toLowerCase().includes(searchText.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `<p class="empty-message">No products found. Please try another search or category.</p>`;
        return;
    }

    grid.innerHTML = filtered.map(createProductCard).join("");
}

// Change active category filter
function filterCategory(category, buttonElement) {
    activeCategory = category;

    // Highlight active button
    document.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.classList.remove("active");
    });
    if (buttonElement) {
        buttonElement.classList.add("active");
    }

    renderProducts();
}

// Save cart to localStorage and update UI
function saveAndRenderCart() {
    localStorage.setItem("kdp_nvq5_cart", JSON.stringify(cart));

    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    // Update Cart button count in navbar
    const countEl = document.getElementById("cart-count");
    if (countEl) countEl.textContent = totalItems;

    // Update Cart modal list
    const listEl = document.getElementById("cart-items");
    const totalEl = document.getElementById("cart-total");
    if (!listEl || !totalEl) return;

    if (cart.length === 0) {
        listEl.innerHTML = `<p class="empty-message">Your shopping cart is empty.</p>`;
    } else {
        listEl.innerHTML = cart
            .map(
                (item, index) => `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong><br>
                    <span>${formatPrice(item.price)} × ${item.qty}</span>
                </div>
                <div class="cart-item-controls">
                    <button type="button" class="qty-btn" onclick="changeQty(${index}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button type="button" class="qty-btn" onclick="changeQty(${index}, 1)">+</button>
                    <button type="button" class="remove-link" onclick="removeFromCart(${index})">Remove</button>
                </div>
            </div>
        `
            )
            .join("");
    }

    totalEl.textContent = formatPrice(totalPrice);
}

// Add item to cart
function addToCart(productId) {
    const product = products.find((item) => item.id === productId);
    if (!product) return;

    const existing = cart.find((item) => item.id === productId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            qty: 1
        });
    }

    saveAndRenderCart();
    showToast(`${product.name} added to cart!`);
}

// Increase or decrease quantity
function changeQty(index, amount) {
    cart[index].qty += amount;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    saveAndRenderCart();
}

// Remove item from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    saveAndRenderCart();
}

// Clear entire cart
function clearCart() {
    cart = [];
    saveAndRenderCart();
    showToast("Cart cleared.");
}

// Open and close Cart modal
function openCart() {
    const modal = document.getElementById("cart-modal");
    if (modal) modal.classList.add("open");
}

function closeCart() {
    const modal = document.getElementById("cart-modal");
    if (modal) modal.classList.remove("open");
}

// Send cart order via WhatsApp
function orderCartOnWhatsApp() {
    if (cart.length === 0) {
        showToast("Your cart is empty.");
        return;
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    let message = "Hello Kumudu Dress Point! I would like to order:\n\n";
    cart.forEach((item, i) => {
        message += `${i + 1}. ${item.name} x ${item.qty} = ${formatPrice(item.price * item.qty)}\n`;
    });
    message += `\nTotal: ${formatPrice(total)}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
}

// Contact form validation (contact.html)
function validateContactForm(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    let isValid = true;

    // Reset error messages
    document.getElementById("name-error").textContent = "";
    document.getElementById("email-error").textContent = "";
    document.getElementById("phone-error").textContent = "";
    document.getElementById("message-error").textContent = "";
    document.getElementById("form-success").style.display = "none";

    // Validate Name
    if (name.length < 3) {
        document.getElementById("name-error").textContent = "Please enter your full name (at least 3 letters).";
        isValid = false;
    }

    // Validate Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        document.getElementById("email-error").textContent = "Please enter a valid email address.";
        isValid = false;
    }

    // Validate Phone (optional, but must be valid if typed)
    if (phone !== "" && !/^[0-9+\s-]{9,15}$/.test(phone)) {
        document.getElementById("phone-error").textContent = "Please enter a valid phone number.";
        isValid = false;
    }

    // Validate Message
    if (message.length < 10) {
        document.getElementById("message-error").textContent = "Please enter a message (at least 10 characters).";
        isValid = false;
    }

    if (isValid) {
        const successBox = document.getElementById("form-success");
        successBox.textContent = `Thank you, ${name}! Your message has been received. We will contact you soon.`;
        successBox.style.display = "block";
        event.target.reset();
    }
}

// Run when page finishes loading
document.addEventListener("DOMContentLoaded", () => {
    renderFeaturedProducts();
    renderProducts();
    saveAndRenderCart();

    // Mobile menu toggle
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("open");
        });
    }

    // Search input listener on products page
    const searchInput = document.getElementById("search-input");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            searchText = e.target.value;
            renderProducts();
        });
    }

    // Contact form listener
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", validateContactForm);
    }

    // Close cart modal when clicking outside the white box
    const cartModal = document.getElementById("cart-modal");
    if (cartModal) {
        cartModal.addEventListener("click", (e) => {
            if (e.target.id === "cart-modal") closeCart();
        });
    }
});
