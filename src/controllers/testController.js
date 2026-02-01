import TestResult from '../models/testResult.js';
import Question from '../models/Question.js';

export const submitTest = async (req, res) => {
  try {
    const { answers } = req.body; // Mengambil objek { id_soal: nilai } dari frontend

    // Validasi sederhana: pastikan data answers ada
    if (!answers || Object.keys(answers).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Jawaban tidak ditemukan atau kosong.',
      });
    }

    // Hitung jumlah jawaban yang masuk
    const totalAnswered = Object.keys(answers).length;

    // Return JSON sederhana untuk memastikan koneksi OK
    return res.status(200).json({
      success: true,
      message: 'Data berhasil diterima oleh server!',
      data: {
        total_soal_dijawab: totalAnswered,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error('Error pada submitTest:', error);
    return res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan pada server.',
      error: error.message,
    });
  }
};
