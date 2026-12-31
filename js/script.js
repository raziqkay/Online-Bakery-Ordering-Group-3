
// Get current year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Display current year
document.getElementById("year").textContent = new Date().getFullYear();


// PRODUCT PAGE FUNCTIONS

const products = document.querySelectorAll(".product-item");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const priceFilter = document.getElementById("priceFilter");
const flavorFilter = document.getElementById("flavorFilter");
const stockFilter = document.getElementById("stockFilter");
const categoryButtons = document.querySelectorAll(".category-btn");

let selectedCategory = "all";
let cartCount = 0;


// Filter Products
function filterProducts() {

    const searchText = searchInput.value.toLowerCase();

    let visibleProducts = [];

    products.forEach(function(product) {

        const name = product.dataset.name.toLowerCase();
        const category = product.dataset.category;
        const price = Number(product.dataset.price);
        const flavor = product.dataset.flavor;
        const stock = product.dataset.stock;

        let showProduct = true;

        if (!name.includes(searchText)) {
            showProduct = false;
        }

        if (selectedCategory !== "all" && category !== selectedCategory) {
            showProduct = false;
        }

        if (priceFilter.value === "low" && price >= 20) {
            showProduct = false;
        }

        if (priceFilter.value === "medium" && (price < 20 || price > 50)) {
            showProduct = false;
        }

        if (priceFilter.value === "high" && price <= 50) {
            showProduct = false;
        }

        if (flavorFilter.value !== "all" && flavor !== flavorFilter.value) {
            showProduct = false;
        }

        if (stockFilter.value !== "all" && stock !== stockFilter.value) {
            showProduct = false;
        }

        if (showProduct) {
            visibleProducts.push(product);
        }

        product.style.display = showProduct ? "" : "none";
    });

    // Sorting
    if (sortSelect.value !== "default") {

        visibleProducts.sort(function(a, b) {

            const priceA = Number(a.dataset.price);
            const priceB = Number(b.dataset.price);

            if (sortSelect.value === "low") {
                return priceA - priceB;
            }

            if (sortSelect.value === "high") {
                return priceB - priceA;
            }

            if (sortSelect.value === "name") {
                return a.dataset.name.localeCompare(b.dataset.name);
            }
        });

        const productList = document.getElementById("productList");

        visibleProducts.forEach(function(product) {
            productList.appendChild(product);
        });
    }

    document.getElementById("noResults").style.display =
        visibleProducts.length === 0 ? "block" : "none";
}


// Search
if (searchInput) {
    searchInput.addEventListener("input", filterProducts);
}


// Sorting
if (sortSelect) {
    sortSelect.addEventListener("change", filterProducts);
}


// Price Filter
if (priceFilter) {
    priceFilter.addEventListener("change", filterProducts);
}


// Flavour Filter
if (flavorFilter) {
    flavorFilter.addEventListener("change", filterProducts);
}


// Stock Filter
if (stockFilter) {
    stockFilter.addEventListener("change", filterProducts);
}


// Category Buttons
categoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        categoryButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        filterProducts();
    });
});


// Add to Cart
document.querySelectorAll(".add-cart").forEach(function(button) {

    button.addEventListener("click", function() {

        cartCount++;

        document.getElementById("cartCount").textContent = cartCount;

        alert("Product added to cart!");
    });
});


// Safe footer year update
const yearEl = document.getElementById("year");
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}

// Shared cart helpers using localStorage
function getCart() {
    return JSON.parse(localStorage.getItem("sugarBloomCart") || "[]");
}

function saveCart(cart) {
    localStorage.setItem("sugarBloomCart", JSON.stringify(cart));
    updateCartBadge();
}

function updateCartBadge() {
    const cartCountEl = document.getElementById("cartCount");
    if (!cartCountEl) return;

    const totalQty = getCart().reduce((sum, item) => sum + item.qty, 0);
    cartCountEl.textContent = totalQty;
}

updateCartBadge();


// PRODUCT DETAIL PAGE FUNCTIONS
const detailForm = document.getElementById("productDetailForm");

if (detailForm) {
    const mainImg = document.getElementById("mainProductImg");
    const thumbButtons = document.querySelectorAll(".thumb-btn");
    const qtyInput = document.getElementById("detailQty");
    const qtyMinus = document.getElementById("qtyMinus");
    const qtyPlus = document.getElementById("qtyPlus");
    const addCartBtn = document.getElementById("detailAddCart");
    const dateInput = document.getElementById("fulfillmentDate");

    // Set minimum date to today
    if (dateInput) {
        const today = new Date().toISOString().split("T")[0];
        dateInput.min = today;
    }

    // Thumbnail gallery switcher
    thumbButtons.forEach(function(btn) {
        btn.addEventListener("click", function() {
            thumbButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            if (mainImg) {
                mainImg.src = btn.dataset.img;
                mainImg.alt = btn.dataset.alt || "Product Image";
            }
        });
    });

    // Quantity controls
    if (qtyMinus && qtyInput) {
        qtyMinus.addEventListener("click", function() {
            const current = Number(qtyInput.value) || 1;
            if (current > 1) qtyInput.value = current - 1;
        });
    }

    if (qtyPlus && qtyInput) {
        qtyPlus.addEventListener("click", function() {
            const current = Number(qtyInput.value) || 1;
            if (current < 50) qtyInput.value = current + 1;
        });
    }

    function buildOrderItem() {
        const name = document.getElementById("detailName").textContent.trim();
        const priceText = document.getElementById("detailPrice").textContent.replace(/[^\d.]/g, "");
        const price = Number(priceText) || 0;
        const flavour = document.getElementById("detailFlavour").value;
        const qty = Math.max(1, Number(qtyInput.value) || 1);
        const cakeMessage = document.getElementById("cakeMessage").value.trim();
        const date = dateInput ? dateInput.value : "";
        const time = document.getElementById("fulfillmentTime").value;

        return {
            name,
            price,
            flavour,
            qty,
            cakeMessage,
            date,
            time
        };
    }

    // Add to Cart
    if (addCartBtn) {
        addCartBtn.addEventListener("click", function() {
            const item = buildOrderItem();
            const cart = getCart();
            cart.push(item);
            saveCart(cart);
            alert(`${item.name} (${item.qty}) added to cart!`);
        });
    }

    // Buy Now
    detailForm.addEventListener("submit", function(e) {
        e.preventDefault();
        const item = buildOrderItem();
        const cart = getCart();
        cart.push(item);
        saveCart(cart);
        window.location.href = "cart.html";
    });
}

// ACCOUNT PAGE FUNCTIONS
const accountMenuButtons = document.querySelectorAll("[data-account-tab]");
const profileForm = document.getElementById("profileForm");

if (accountMenuButtons.length > 0 && profileForm) {
    const headingEl = document.getElementById("accountHeading");
    const panels = {
        profile: document.getElementById("tab-profile"),
        orders: document.getElementById("tab-orders"),
        settings: document.getElementById("tab-settings")
    };
    const headings = {
        profile: "MY PROFILE",
        orders: "ORDER TRACKING",
        settings: "SETTINGS"
    };

    const nameInput = document.getElementById("profileName");
    const emailInput = document.getElementById("profileEmail");
    const dobInput = document.getElementById("profileDob");
    const profileStatus = document.getElementById("profileStatus");

    const savedProfile = JSON.parse(localStorage.getItem("sugarBloomProfile") || "{}");
    if (savedProfile.name) nameInput.value = savedProfile.name;
    if (savedProfile.email) emailInput.value = savedProfile.email;
    if (savedProfile.dob) dobInput.value = savedProfile.dob;

    accountMenuButtons.forEach(function(btn) {
        btn.addEventListener("click", function() {
            const tabKey = btn.dataset.accountTab;

            accountMenuButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            Object.keys(panels).forEach(function(key) {
                if (panels[key]) {
                    panels[key].classList.toggle("active", key === tabKey);
                }
            });

            if (headingEl && headings[tabKey]) {
                headingEl.textContent = headings[tabKey];
            }
        });
    });

    profileForm.addEventListener("submit", function(e) {
        e.preventDefault();
        const profileData = {
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            dob: dobInput.value
        };
        localStorage.setItem("sugarBloomProfile", JSON.stringify(profileData));
        if (profileStatus) {
            profileStatus.textContent = "Profile saved!";
        }
    });

    const settingsForm = document.getElementById("settingsForm");
    const settingsStatus = document.getElementById("settingsStatus");
    if (settingsForm) {
        settingsForm.addEventListener("submit", function(e) {
            e.preventDefault();
            if (settingsStatus) {
                settingsStatus.textContent = "Settings updated!";
            }
        });
    }

    const logoutBtn = document.getElementById("accountLogoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", function() {
            localStorage.removeItem("sugarBloomProfile");
            profileForm.reset();
            if (profileStatus) {
                profileStatus.textContent = "You have been logged out.";
            }
            alert("Logged out successfully.");
        });
    }
}

// CART PAGE FUNCTIONS
const cartContainer = document.getElementById("cartItemsContainer");

if (cartContainer) {
    const SST_RATE = 0.06;
    const emptyBox = document.getElementById("cartEmptyBox");
    const subtotalEl = document.getElementById("cartSubtotal");
    const sstEl = document.getElementById("cartSst");
    const totalEl = document.getElementById("cartTotal");
    const checkoutBtn = document.getElementById("checkoutBtn");
    const clearCartBtn = document.getElementById("clearCartBtn");
    const checkoutStatus = document.getElementById("checkoutStatus");

    function formatRM(amount) {
        return "RM " + Number(amount || 0).toFixed(2);
    }

    function getImageForItem(item) {
        if (item.image) return item.image;
        const name = (item.name || "").toLowerCase();
        if (name.includes("classic")) return "images/classicCake.jpg";
        if (name.includes("chocolate croissant")) return "images/chocCrossaint.jpg";
        if (name.includes("butter croissant")) return "images/butterCrossaint.jpg";
        if (name.includes("sourdough")) return "images/sourdough.jpg";
        if (name.includes("chocolate bread")) return "images/chocBread.jpg";
        return "images/strawberryCake.jpg";
    }

    function renderCart() {
        const cart = getCart();
        cartContainer.innerHTML = "";

        if (!cart.length) {
            emptyBox.style.display = "block";
            if (clearCartBtn) clearCartBtn.style.display = "none";
            if (checkoutBtn) checkoutBtn.disabled = true;
            subtotalEl.textContent = formatRM(0);
            sstEl.textContent = formatRM(0);
            totalEl.textContent = formatRM(0);
            updateCartBadge();
            return;
        }

        emptyBox.style.display = "none";
        if (clearCartBtn) clearCartBtn.style.display = "inline-block";
        if (checkoutBtn) checkoutBtn.disabled = false;

        let subtotal = 0;

        cart.forEach(function(item, index) {
            const qty = Math.max(1, Number(item.qty) || 1);
            const price = Number(item.price) || 0;
            subtotal += price * qty;

            const metaParts = [];
            if (item.flavour) metaParts.push("Flavour: " + item.flavour);
            if (item.cakeMessage) metaParts.push('Note: "' + item.cakeMessage + '"');
            if (item.date || item.time) {
                metaParts.push([item.date, item.time].filter(Boolean).join(" • "));
            }

            const card = document.createElement("div");
            card.className = "cart-item-card";
            card.innerHTML = `
                <div class="cart-item-left">
                    <img src="${getImageForItem(item)}" alt="${item.name}" class="cart-item-img">
                    <div>
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">${formatRM(price)}</div>
                        ${metaParts.length ? `<div class="cart-item-meta">${metaParts.join(" | ")}</div>` : ""}
                    </div>
                </div>
                <div class="cart-item-actions">
                    <div class="cart-qty-group">
                        <button type="button" class="cart-qty-btn" data-action="dec" data-index="${index}" aria-label="Decrease quantity">-</button>
                        <span class="cart-qty-val">${qty}</span>
                        <button type="button" class="cart-qty-btn" data-action="inc" data-index="${index}" aria-label="Increase quantity">+</button>
                    </div>
                    <button type="button" class="cart-remove-btn" data-action="remove" data-index="${index}" aria-label="Remove item">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
            `;
            cartContainer.appendChild(card);
        });

        const sst = subtotal * SST_RATE;
        const total = subtotal + sst;

        subtotalEl.textContent = formatRM(subtotal);
        sstEl.textContent = formatRM(sst);
        totalEl.textContent = formatRM(total);
        updateCartBadge();
    }

    cartContainer.addEventListener("click", function(e) {
        const btn = e.target.closest("[data-action]");
        if (!btn) return;

        const index = Number(btn.dataset.index);
        const action = btn.dataset.action;
        const cart = getCart();
        if (!cart[index]) return;

        if (action === "inc") {
            cart[index].qty = (Number(cart[index].qty) || 1) + 1;
        } else if (action === "dec") {
            const nextQty = (Number(cart[index].qty) || 1) - 1;
            if (nextQty <= 0) {
                cart.splice(index, 1);
            } else {
                cart[index].qty = nextQty;
            }
        } else if (action === "remove") {
            cart.splice(index, 1);
        }

        saveCart(cart);
        renderCart();
    });

    if (clearCartBtn) {
        clearCartBtn.addEventListener("click", function() {
            saveCart([]);
            if (checkoutStatus) checkoutStatus.textContent = "";
            renderCart();
        });
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", function() {
            const cart = getCart();
            if (!cart.length) return;

            saveCart([]);
            renderCart();
            if (checkoutStatus) {
                checkoutStatus.textContent = "Order placed! Thank you for ordering from Sugar Bloom Bakery.";
            }
        });
    }

    renderCart();
}

// CHECKOUT PAGE FUNCTIONS
const checkoutForm = document.getElementById("checkoutForm");
const checkoutItemsContainer = document.getElementById("checkoutItemsContainer");

if (checkoutForm && checkoutItemsContainer) {
    const SST_RATE = 0.06;
    const emptyBox = document.getElementById("checkoutEmptyBox");
    const voucherSelect = document.getElementById("voucherSelect");
    const subtotalEl = document.getElementById("checkoutSubtotal");
    const discountRow = document.getElementById("checkoutDiscountRow");
    const discountEl = document.getElementById("checkoutDiscount");
    const sstEl = document.getElementById("checkoutSst");
    const totalEl = document.getElementById("checkoutTotal");
    const placeOrderBtn = document.getElementById("placeOrderBtn");
    const statusEl = document.getElementById("placeOrderStatus");

    function formatRM(amount) {
        return "RM " + Number(amount || 0).toFixed(2);
    }

    function getCheckoutImage(item) {
        if (item.image) return item.image;
        const name = (item.name || "").toLowerCase();
        if (name.includes("classic")) return "images/classicCake.jpg";
        if (name.includes("chocolate croissant")) return "images/chocCrossaint.jpg";
        if (name.includes("butter croissant")) return "images/butterCrossaint.jpg";
        if (name.includes("sourdough")) return "images/sourdough.jpg";
        if (name.includes("chocolate bread")) return "images/chocBread.jpg";
        return "images/strawberryCake.jpg";
    }

    function computeDiscount(subtotal) {
        if (!voucherSelect || subtotal <= 0) return 0;
        const val = voucherSelect.value;
        if (val === "0.10" || val === "0.15") {
            return subtotal * Number(val);
        }
        if (val === "5") {
            return Math.min(subtotal, 5);
        }
        return 0;
    }

    function renderCheckout() {
        const cart = getCart();
        checkoutItemsContainer.innerHTML = "";

        if (!cart.length) {
            checkoutItemsContainer.style.display = "none";
            emptyBox.style.display = "block";
            if (placeOrderBtn) placeOrderBtn.disabled = true;

            subtotalEl.textContent = formatRM(0);
            if (discountRow) discountRow.style.display = "none";
            sstEl.textContent = formatRM(0);
            totalEl.textContent = formatRM(0);
            updateCartBadge();
            return;
        }

        checkoutItemsContainer.style.display = "block";
        emptyBox.style.display = "none";
        if (placeOrderBtn) placeOrderBtn.disabled = false;

        let subtotal = 0;

        cart.forEach(function(item) {
            const qty = Math.max(1, Number(item.qty) || 1);
            const price = Number(item.price) || 0;
            subtotal += price * qty;

            const details = [];
            details.push("Qty: " + qty);
            if (item.flavour) details.push("Flavour: " + item.flavour);
            if (item.cakeMessage) details.push('Message: "' + item.cakeMessage + '"');
            if (item.date || item.time) {
                details.push("Schedule: " + [item.date, item.time].filter(Boolean).join(" • "));
            }

            const row = document.createElement("div");
            row.className = "checkout-item-row";
            row.innerHTML = `
                <img src="${getCheckoutImage(item)}" alt="${item.name}" class="checkout-item-img">
                <div>
                    <div class="checkout-item-name">${item.name}</div>
                    <div class="checkout-item-price">${formatRM(price * qty)}</div>
                    <div class="checkout-item-lines">${details.join("<br>")}</div>
                </div>
            `;
            checkoutItemsContainer.appendChild(row);
        });

        const discount = computeDiscount(subtotal);
        const afterDiscount = Math.max(0, subtotal - discount);
        const sst = afterDiscount * SST_RATE;
        const total = afterDiscount + sst;

        subtotalEl.textContent = formatRM(subtotal);
        if (discountRow && discountEl) {
            discountRow.style.display = discount > 0 ? "flex" : "none";
            discountEl.textContent = "-" + formatRM(discount);
        }
        sstEl.textContent = formatRM(sst);
        totalEl.textContent = formatRM(total);
        updateCartBadge();
    }

    if (voucherSelect) {
        voucherSelect.addEventListener("change", renderCheckout);
    }

    checkoutForm.addEventListener("submit", function(e) {
        e.preventDefault();
        const cart = getCart();
        if (!cart.length) return;

        const selectedPayment = document.querySelector('input[name="paymentMethod"]:checked');
        const method = selectedPayment ? selectedPayment.value : "Online Banking";

        saveCart([]);
        renderCheckout();

        if (statusEl) {
            statusEl.textContent = `Order placed via ${method}! Thank you for ordering from Sugar Bloom Bakery.`;
        }
    });

    renderCheckout();
}