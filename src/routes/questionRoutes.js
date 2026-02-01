import express from 'express';
import {
  getQuestions,
  createQuestion,
  updateQuestion,
  deleteQuestion,
} from '../controllers/QuestionController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

/**
 * Semua route di bawah ini diproteksi.
 * GET: Bisa diakses siswa (untuk mengerjakan tes) & admin (untuk kelola).
 * POST/PUT/DELETE: Hanya bisa diakses oleh Admin.
 */

router.get('/', getQuestions);
router.post('/', protect, admin, createQuestion);
router.put('/:id', protect, admin, updateQuestion);
router.delete('/:id', protect, admin, deleteQuestion);

export default router;
