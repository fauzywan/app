import express from 'express';
import { saveResult, getAllResults } from '../controllers/resultController.js';

const router = express.Router();

// Endpoint: POST /api/results
router.post('/', saveResult);

// Endpoint: GET /api/results (Untuk Dashboard Admin)
router.get('/', getAllResults);

export default router;
