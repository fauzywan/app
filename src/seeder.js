import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import User from './models/User.js'; // Import model User
import Question from './models/Question.js';
import { QuestionsData } from './data/QuestionData.js';

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    // 1. Seed Data Pertanyaan (Question)
    await Question.deleteMany();
    await Question.insertMany(QuestionsData);
    console.log('✅ Data Instrumen Berhasil Diperbarui');

    // 2. Seed Data Admin Utama
    // Cek apakah admin sudah ada agar tidak duplikat
    const adminExists = await User.findOne({ role: 'admin' });

    if (!adminExists) {
      await User.create({
        username: 'admin_bk', // Ini username untuk login admin nanti
        password: 'password123', // Akan otomatis di-hash oleh pre-save hook di model User
        role: 'admin',
        studentId: null,
      });
      console.log('✅ Akun Admin Berhasil Dibuat: admin_bk / password123');
    } else {
      console.log('ℹ️ Akun Admin sudah ada, melewati proses pembuatan.');
    }

    console.log('🚀 Proses Seeding Selesai!');
    process.exit();
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

seedData();
