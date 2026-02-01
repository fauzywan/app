import express from 'express';
const router = express.Router();
import { submitTest } from '../controllers/testController.js';
import { protect } from '../middleware/authMiddleware.js'; // Pastikan user harus login

// Endpoint: POST /api/tests/submit
router.post('/submit', submitTest);

export default router;
