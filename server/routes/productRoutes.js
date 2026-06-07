const express = require("express");
const router = express.Router();

const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  searchProducts,
  getProductsByArtisan,
} = require("../controllers/productController");

router.post("/", createProduct);

router.get("/", getProducts);

router.get("/search", searchProducts);

router.get("/:id", getProductById);

router.put("/:id", updateProduct);

router.delete("/:id", deleteProduct);

router.get("/:id", getProductById);

router.get("/artisan/:artisanId", getProductsByArtisan);

module.exports = router;