import express from 'express';
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  getCategoryById,
} from '../controllers/categoryController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Semua user yang login bisa melihat kategori (untuk keperluan select option)
router.get('/', getCategories);

// Hanya admin yang bisa mengelola data master kategori
router.post('/', protect, admin, createCategory);
router.get('/:id', protect, admin, getCategoryById);
router.put('/:id', protect, admin, updateCategory);
router.delete('/:id', protect, admin, deleteCategory);

export default router;
