const express = require('express');
const router = express.Router();
const {
  seedCategories,
  createCategory,
  getAllCategories,
} = require('../controllers/categoryController');
const { protect, admin } = require('../middlewares/authMiddleware');

// @desc    Seed initial categories
// @route   POST /api/categories/seed
// @access  Private (Admin)
router.post('/seed', protect, admin, seedCategories);

// @desc    Create a new category
// @route   POST /api/categories
// @access  Private (Admin)
router.post('/', protect, admin, createCategory);

// @desc    Get all categories
// @route   GET /api/categories
// @access  Public
router.get('/', getAllCategories);

module.exports = router;