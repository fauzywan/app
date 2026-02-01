import express from 'express';
import {
  getCriteria,
  updateCriteria,
} from '../controllers/criteriaController.js';

const router = express.Router();

// Endpoint: GET /api/criteria
// Digunakan frontend (ResultPage) untuk ambil bobot sebelum hitung TOPSIS
router.get('/', getCriteria);

// Endpoint: PUT /api/criteria
// Digunakan admin untuk mengubah bobot kriteria
router.put('/', updateCriteria);

export default router;
