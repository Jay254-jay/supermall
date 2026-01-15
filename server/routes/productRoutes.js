// productRoutes.js

const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");
const upload = require("../middlewares/upload");

// Route to create product with image
router.post('/add', upload.single('image'), productController.createProduct);

// Route to get all products
router.get("/", productController.getAllProducts);

// Route to get product details by ID
router.get("/:id", productController.getProductDetailsById);

// Route to create a new product
router.post("/create", productController.createProduct);

// Route to update an existing product
router.post("/update", productController.updateProduct);

// Route to delete a product by ID
router.delete("/delete/:id", productController.deleteProduct);

module.exports = router;
