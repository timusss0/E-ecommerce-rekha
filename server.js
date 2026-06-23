const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

let products = [{
        id: 1,
        name: "Laptop ASUS",
        price: 8500000,
        stock: 10,
        category: "Laptop"
    },
    {
        id: 2,
        name: "Mouse Logitech",
        price: 250000,
        stock: 20,
        category: "Accessories"
    },
    {
        id: 3,
        name: "Mechanical Keyboard",
        price: 650000,
        stock: 15,
        category: "Accessories"
    },
    {
        id: 4,
        name: "Gaming Headset",
        price: 450000,
        stock: 12,
        category: "Audio"
    }
];

let orders = [];

app.get("/api/products", (req, res) => {
    res.status(200).json(products);
});

app.get("/api/products/:id", (req, res) => {

    const product = products.find(
        p => p.id == req.params.id
    );

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.json(product);
});

app.post("/api/orders", (req, res) => {

    const { items } = req.body;

    if (!items || items.length === 0) {
        return res.status(400).json({
            message: "Cart is empty"
        });
    }

    let total = 0;

    items.forEach(item => {
        total += item.price;
    });

    const order = {
        id: orders.length + 1,
        items,
        total,
        createdAt: new Date()
    };

    orders.push(order);

    res.status(201).json({
        message: "Order Created",
        order
    });
});

app.get("/api/orders", (req, res) => {
    res.json(orders);
});

app.delete("/api/orders", (req, res) => {
    orders = [];

    res.json({
        message: "All orders deleted"
    });
});

const PORT = 3200;

// 3. Modifikasi bagian app.listen agar tidak mengganggu sistem serverless Vercel
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

// 4. WAJIB: Export module app di bagian paling bawah
module.exports = app;
