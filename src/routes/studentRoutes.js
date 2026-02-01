import express from 'express';

import { protect } from '../middleware/authMiddleware.js';
import {
  getAllStudent,
  updateStudentProfile,
  getStudentProfile,
  updatePreferences,
  updateNonAcademicData,
} from '../controllers/studentController.js';

const router = express.Router();

// Semua route di bawah ini membutuhkan login (token)
router.use(protect);

// --- Profil & Identitas ---
// GET /api/students/me -> Ambil data profil siswa yang sedang login
router.post('/', getAllStudent);
router.get('/me', getStudentProfile);
// PUT /api/students/profile -> Update Nama & Kelas
router.put('/profile', updateStudentProfile);

// --- Data Kriteria SPK ---
// PUT /api/students/academic -> Update Nilai Rapor (C3)
router.put('/academic', updateNonAcademicData);

// PUT /api/students/non-academic -> Update Prestasi/Sertifikat (C4)
router.put('/non-academic', updateNonAcademicData);

// PUT /api/students/preferences -> Update Pilihan Jurusan (C5)
router.put('/preferences', updatePreferences);

export default router;
