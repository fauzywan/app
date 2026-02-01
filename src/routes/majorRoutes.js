import express from 'express';
import {
  getAllMajors,
  createMajor,
  updateMajor,
  deleteMajor,
  getMajorById,
} from '../controllers/MajorController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Semua akses CRUD jurusan butuh login
router.get('/:id', getMajorById);
router.get('/', getAllMajors);
router.post('/', protect, createMajor);
router.put('/:id', protect, updateMajor);
router.delete('/:id', protect, deleteMajor);

export default router;
