import express from 'express';
import dotenv from 'dotenv';
import db from './config/db.js'; // Pastikan membuat file koneksi DB
import authRoutes from './routes/authRoutes.js';
import majorRoutes from './routes/majorRoutes.js';
import studentRoutes from './routes/studentRoutes.js';
import categorieRoutes from './routes/categorieRoutes.js';
import questionRoutes from './routes/questionRoutes.js';
import resultRoutes from './routes/resultRoutes.js';
import critetiaRoutes from './routes/critetiaRoutes.js';
import testRoutes from './routes/testRoutes.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ... di bagian middleware
app.use(express.json());
app.use(cookieParser());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/majors', majorRoutes);
app.use('/api/questions', questionRoutes);
app.use('/api/categories', categorieRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/tests', testRoutes);
app.use('/api/results', resultRoutes);
app.use('/api/criteria', critetiaRoutes);
// Database Connection & Server Start
db()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Gagal menyalakan server karena koneksi DB:', err);
  });
