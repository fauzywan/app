import express from 'express';
import {
  startSession,
  submitAnswers,
} from '../controllers/sessionController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Semua route ini butuh login (JWT)
router.post('/start', protect, startSession);
router.post('/submit', protect, submitAnswers);

export default router;
