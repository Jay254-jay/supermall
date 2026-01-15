const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// @desc    Seed initial categories
// @route   POST /api/categories/seed
// @access  Private (Admin)
const seedCategories = async (req, res) => {
    const initialCategoriesData = [
        { name: "Kids Clothes", description: "Clothing for children" },
        { name: "Sports&Outdoors", description: "Sports and outdoor activities" },
        { name: "Toys & Game", description: "Toys and games for kids" },
        { name: "Other sports", description: "Other sports equipment" },
        { name: "Cycling", description: "Cycling gear and accessories" },
        { name: "Camping & Hiking", description: "Camping and hiking equipment" },
        { name: "Fitness", description: "Fitness gear and accessories" }
    ];
    try {
        await prisma.category.createMany({ data: initialCategoriesData, skipDuplicates: true });
        res.status(201).json({ message: "Categories seeded successfully!" });
    } catch (err) {
        console.error("Error seeding categories:", err.message);
        res.status(500).json({ error: "Failed to seed categories." });
    }
};

// @desc    Create a new category
// @route   POST /api/categories
// @access  Private (Admin)
const createCategory = async (req, res) => {
    try {
        const newCategory = await prisma.category.create({ data: req.body });
        res.status(201).json(newCategory);
    } catch (err) {
        console.error("Error creating category:", err.message);
        res.status(400).json({ error: "Failed to create category." });
    }
};

// @desc    Get all categories
// @route   GET /api/categories
// @access  Public
const getAllCategories = async (req, res) => {
    try {
        const categories = await prisma.category.findMany();
        res.json(categories);
    } catch (err) {
        console.error("Error fetching categories:", err.message);
        res.status(500).json({ error: "Failed to fetch categories." });
    }
};

module.exports = {
    seedCategories,
    createCategory,
    getAllCategories,
};