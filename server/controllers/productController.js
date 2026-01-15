const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// Create Product
exports.createProduct = async (req, res) => {
    const { name, price, description, categoryId } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : null;

    try {
        const product = await prisma.product.create({
            data: {
                name,
                price: parseFloat(price),
                description,
                image,
                categoryId: categoryId ? parseInt(categoryId) : null,
            },
        });
        res.status(201).json({ message: "Product created", product });
    } catch (err) {
        console.error("Error creating product:", err);
        res.status(500).json({ message: "Error creating product." });
    }
};

// Get All Products
exports.getAllProducts = async (req, res) => {
    try {
        const products = await prisma.product.findMany({
            include: { category: true },
        });
        res.json(products);
    } catch (error) {
        console.error("Error fetching products:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

// Get Product by ID
exports.getProductDetailsById = async (req, res) => {
    const productId = parseInt(req.params.id);

    try {
        const product = await prisma.product.findUnique({
            where: { id: productId },
            include: { category: true },
        });

        if (!product) {
            return res.status(404).json({ message: "Product not found." });
        }

        res.json(product);
    } catch (err) {
        console.error("Error fetching product:", err);
        res.status(500).json({ message: "Error fetching product." });
    }
};

// Update Product
exports.updateProduct = async (req, res) => {
    const { id, name, price, description } = req.body;

    try {
        const updatedProduct = await prisma.product.update({
            where: { id: parseInt(id) },
            data: { name, price: parseFloat(price), description },
        });
        res.json(updatedProduct);
    } catch (err) {
        console.error("Error updating product:", err);
        res.status(500).json({ message: "Error updating product." });
    }
};

// Delete Product
exports.deleteProduct = async (req, res) => {
    const productId = parseInt(req.params.id);

    try {
        await prisma.product.delete({ where: { id: productId } });
        res.json({ message: "Product deleted successfully." });
    } catch (err) {
        console.error("Error deleting product:", err);
        res.status(500).json({ message: "Error deleting product." });
    }
};
