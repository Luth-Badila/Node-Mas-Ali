const express = require("express");
const db = require("./config/db");
require("dotenv").config();

const app = express();
app.use(express.json());

// GET all products
app.get("/api/products", (req, res) => {
  const sql = "SELECT * FROM products";
  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: "Database query error" });
    }
    res.json(results);
  });
});

// GET single product by ID
app.get("/api/products/:id", (req, res) => {
  const sql = "SELECT * FROM products WHERE id = ?";
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: "Database query error" });
    if (result.length === 0) return res.status(404).json({ error: "Product not found" });
    res.json(result[0]);
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
