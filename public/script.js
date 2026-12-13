const menuContainer = document.getElementById("menu-container");
const cartContainer = document.getElementById("cart-container");
const totalElement = document.getElementById("total");
const orderForm = document.getElementById("order-form");
const messageElement = document.getElementById("message");

let menuItems = [];
let cart = [];

// Load menu
async function loadMenu() {
    try {
        const response = await fetch("/api/menu");

        if (!response.ok) {
            throw new Error("Menu could not be loaded");
        }

        menuItems = await response.json();

        displayMenu();
    } catch (error) {
        menuContainer.innerHTML =
            "<p>Unable to load menu. Please refresh.</p>";
    }
}

// Display menu
function displayMenu() {
    menuContainer.innerHTML = menuItems.map(food => `
        <article class="menu-card">
            <img src="${food.image}" alt="${food.name}">
            <div class="food-info">
                <h3>${food.name}</h3>
                <p>${food.description}</p>
                <p class="price">₹${food.price}</p>
                <button class="add-button" data-id="${food.id}">
                    Add to cart
                </button>
            </div>
        </article>
    `).join("");

    menuContainer.querySelectorAll(".add-button").forEach(button => {
        button.addEventListener("click", () => {
            addToCart(Number(button.dataset.id));
        });
    });
}

// Add to cart
function addToCart(id) {
    const cartItem = cart.find(item => item.id === id);

    if (cartItem) {
        if (cartItem.quantity >= 20) return;
        cartItem.quantity++;
    } else {
        cart.push({ id, quantity: 1 });
    }

    displayCart();
}

// Change quantity
function changeQuantity(id, change) {
    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }

    displayCart();
}

// Display cart
function displayCart() {
    if (cart.length === 0) {
        cartContainer.innerHTML =
            "<p>Your cart is empty. Add something tasty!</p>";
    } else {
        cartContainer.innerHTML = cart.map(cartItem => {
            const food = menuItems.find(
                item => item.id === cartItem.id
            );

            return `
                <div class="cart-item">
                    <div>
                        <strong>${food.name}</strong>
                        <small>₹${food.price} each</small>
                    </div>

                    <div class="quantity">
                        <button data-id="${food.id}" data-change="-1">-</button>
                        <span>${cartItem.quantity}</span>
                        <button data-id="${food.id}" data-change="1">+</button>
                    </div>

                    <strong>₹${food.price * cartItem.quantity}</strong>
                </div>
            `;
        }).join("");

        cartContainer.querySelectorAll("button").forEach(button => {
            button.addEventListener("click", () => {
                changeQuantity(
                    Number(button.dataset.id),
                    Number(button.dataset.change)
                );
            });
        });
    }

    const total = cart.reduce((sum, cartItem) => {
        const food = menuItems.find(
            item => item.id === cartItem.id
        );

        return sum + food.price * cartItem.quantity;
    }, 0);

    totalElement.textContent = total;

    orderForm.querySelector("button[type='submit']").disabled =
        cart.length === 0;
}

// Place order
orderForm.addEventListener("submit", async event => {
    event.preventDefault();

    const customerName =
        document.getElementById("customer-name").value.trim();

    if (!customerName || cart.length === 0) {
        messageElement.textContent =
            "Enter your name and add food items.";
        return;
    }

    try {
        const response = await fetch("/api/orders", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                customerName,
                items: cart
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        messageElement.textContent =
            `${result.message} Order number: ${result.order.id}`;

        cart = [];

        orderForm.reset();
        displayCart();

    } catch (error) {
        messageElement.textContent =
            error.message || "Something went wrong.";
    }
});

// Start application
loadMenu();
displayCart();
