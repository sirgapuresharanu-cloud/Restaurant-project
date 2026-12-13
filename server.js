const express = require("express");
const path = require("path");
const fs = require("fs");
const menu = require("./data");

const app = express();
const PORT = 3000;

const ordersPath = path.join(__dirname, "orders.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Read saved orders
function readOrders() {
    try {
        if (!fs.existsSync(ordersPath)) {
            return [];
        }

        return JSON.parse(fs.readFileSync(ordersPath, "utf8"));
    } catch (error) {
        return [];
    }
}

// Get menu
app.get("/api/menu", (req, res) => {
    res.json(menu);
});

// Get orders
app.get("/api/orders", (req, res) => {
    res.json(readOrders());
});

// Create order
app.post("/api/orders", (req, res) => {
    const { customerName, items } = req.body;

    if (
        typeof customerName !== "string" ||
        !customerName.trim() ||
        !Array.isArray(items) ||
        items.length === 0
    ) {
        return res.status(400).json({
            message: "Enter your name and add at least one menu item."
        });
    }

    const orderItems = [];

    for (const requestedItem of items) {
        const food = menu.find(
            item => item.id === Number(requestedItem.id)
        );

        const quantity = Number(requestedItem.quantity);

        if (
            !food ||
            !Number.isInteger(quantity) ||
            quantity < 1 ||
            quantity > 20
        ) {
            return res.status(400).json({
                message: "A menu item or quantity is invalid."
            });
        }

        orderItems.push({
            id: food.id,
            name: food.name,
            price: food.price,
            quantity
        });
    }

    const total = orderItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const orders = readOrders();

    const newOrder = {
        id: Date.now(),
        customerName: customerName.trim(),
        items: orderItems,
        total,
        status: "Received",
        createdAt: new Date().toISOString()
    };

    orders.push(newOrder);

    fs.writeFileSync(
        ordersPath,
        JSON.stringify(orders, null, 2)
    );

    res.status(201).json({
        message: "Your order has been placed!",
        order: newOrder
    });
});

app.listen(PORT, () => {
    console.log(`Restaurant app running at http://localhost:${PORT}`);
});
