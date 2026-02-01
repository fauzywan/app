import express from 'express';
import { updateSiswaProfile } from '../controllers/siswaController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Update profil khusus siswa yang sudah login
router.put('/profile', protect, updateSiswaProfile);

export default router;
