const products = [
    {
        id: 1,
        name: "Premium Sneakers",
        price: 2499,
        category: "fashion",
        image: "https://cdn.dummyjson.com/product-images/60/thumbnail.jpg"
    },
    {
        id: 2,
        name: "Wireless Headphones",
        price: 3999,
        category: "electronics",
        image: "https://cdn.dummyjson.com/product-images/89/thumbnail.jpg"
    },
    {
        id: 3,
        name: "Classic Sunglasses",
        price: 899,
        category: "accessories",
        image: "https://cdn.dummyjson.com/product-images/66/thumbnail.jpg"
    },
    {
        id: 4,
        name: "Modern T-Shirt",
        price: 799,
        category: "fashion",
        image: "https://cdn.dummyjson.com/product-images/71/thumbnail.jpg"
    },
    {
        id: 5,
        name: "Smart Watch",
        price: 3499,
        category: "electronics",
        image: "https://cdn.dummyjson.com/product-images/67/thumbnail.jpg"
    },
    {
        id: 6,
        name: "Stylish Handbag",
        price: 1899,
        category: "accessories",
        image: "https://cdn.dummyjson.com/product-images/58/thumbnail.jpg"
    }
];

const productsGrid = document.getElementById("products-grid");
const search = document.getElementById("search");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const total = document.getElementById("total");

const cart = document.getElementById("cart");
const overlay = document.getElementById("overlay");

let cartData =
    JSON.parse(localStorage.getItem("shopverse-cart")) || [];

let selectedCategory = "all";

// Display products
function displayProducts(items) {
    productsGrid.innerHTML = "";

    if (items.length === 0) {
        productsGrid.innerHTML = "<p>No products found.</p>";
        return;
    }

    items.forEach(product => {

        productsGrid.innerHTML += `
            <div class="product-card">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

                <h3>${product.name}</h3>

                <p>₹${product.price}</p>

                <button
                    class="add-cart"
                    onclick="addToCart(${product.id})"
                >
                    Add to Cart
                </button>

            </div>
        `;
    });
}

// Search and filter
function filterProducts() {

    const keyword = search.value.toLowerCase();

    const filtered = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(keyword);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayProducts(filtered);
}

search.addEventListener("input", filterProducts);

// Category filters
document.querySelectorAll(".filters button")
    .forEach(button => {

        button.addEventListener("click", () => {

            selectedCategory = button.dataset.category;

            document.querySelectorAll(".filters button")
                .forEach(btn =>
                    btn.classList.remove("active")
                );

            button.classList.add("active");

            filterProducts();
        });
    });

// Add to cart
function addToCart(id) {

    const existing = cartData.find(
        item => item.id === id
    );

    if (existing) {
        existing.quantity++;
    } else {

        const product = products.find(
            item => item.id === id
        );

        cartData.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();

    cart.classList.add("open");
    overlay.classList.add("show");
}

// Update quantity
function changeQuantity(id, amount) {

    const item = cartData.find(
        product => product.id === id
    );

    item.quantity += amount;

    if (item.quantity <= 0) {
        cartData = cartData.filter(
            product => product.id !== id
        );
    }

    updateCart();
}

// Remove product
function removeItem(id) {

    cartData = cartData.filter(
        product => product.id !== id
    );

    updateCart();
}

// Update cart UI
function updateCart() {

    cartItems.innerHTML = "";

    let totalPrice = 0;
    let totalQuantity = 0;

    cartData.forEach(item => {

        totalPrice += item.price * item.quantity;
        totalQuantity += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <h4>${item.name}</h4>

                <p>
                    ₹${item.price} × ${item.quantity}
                </p>

                <div class="quantity-controls">

                    <button
                        onclick="changeQuantity(${item.id}, -1)"
                    >
                        −
                    </button>

                    <span>${item.quantity}</span>

                    <button
                        onclick="changeQuantity(${item.id}, 1)"
                    >
                        +
                    </button>

                    <button
                        onclick="removeItem(${item.id})"
                    >
                        Remove
                    </button>

                </div>

            </div>
        `;
    });

    if (cartData.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    cartCount.textContent = totalQuantity;
    total.textContent = totalPrice.toLocaleString("en-IN");

    localStorage.setItem(
        "shopverse-cart",
        JSON.stringify(cartData)
    );
}

// Open cart
document.getElementById("cart-btn")
    .addEventListener("click", () => {

        cart.classList.add("open");
        overlay.classList.add("show");
    });

// Close cart
function closeCart() {

    cart.classList.remove("open");
    overlay.classList.remove("show");
}

document.getElementById("close-cart")
    .addEventListener("click", closeCart);

overlay.addEventListener("click", closeCart);

// Dark mode
const themeButton =
    document.getElementById("theme-toggle");

function updateThemeIcon() {

    themeButton.textContent =
        document.body.classList.contains("dark")
            ? "☀️"
            : "🌙";
}

if (localStorage.getItem("shopverse-theme") === "dark") {
    document.body.classList.add("dark");
}

updateThemeIcon();

themeButton.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    localStorage.setItem(
        "shopverse-theme",
        document.body.classList.contains("dark")
            ? "dark"
            : "light"
    );

    updateThemeIcon();
});

// Demo checkout
document.querySelector(".checkout-btn")
    .addEventListener("click", () => {

        if (cartData.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        alert(
            "Demo checkout successful! No real payment was made."
        );

        cartData = [];
        updateCart();
        closeCart();
    });

// Initial loading
document.querySelector('[data-category="all"]')
    .classList.add("active");

displayProducts(products);
updateCart();
