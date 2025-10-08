const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json());

// Koneksi ke MongoDB database e_commerce_db
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    dbName: "products", // pastikan ke DB yang benar
  })
  .then(() => console.log("✅ Connected to MongoDB products"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Definisi Schema & Model (collection products)
const productSchema = new mongoose.Schema(
  {
    name: String,
    price: Number,
    description: String,
  },
  { collection: "products" } // paksa pakai collection "products"
);

const Product = mongoose.model("Product", productSchema);

// READ all products
app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find(); // ambil semua data dari collection
    // products
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: "Database query error" });
  }
});

// READ single product by ID
app.get("/api/products/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: "Database query error" });
  }
});

// Jalankan server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
