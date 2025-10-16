import express from "express";
// import product from "../models/products";
import product from "../models/products.js"



const router = express.Router();

// ✅ GET all products
router.get("/", async (req, res) => {
  try {
    const products = await product.find({});
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ GET products by category
router.get("/category/:category", async (req, res) => {
  try {
    const products = await Product.find({ category: req.params.category });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
