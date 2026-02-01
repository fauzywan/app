import Session from '../models/Session.js';
import Answer from '../models/Answer.js';

// 1. Mulai Sesi Baru
export const startSession = async (req, res) => {
  try {
    // Ambil studentId dari token JWT (req.user sudah diisi oleh authMiddleware)
    const studentId = req.user.studentId;

    // Cek jika ada sesi aktif yang belum selesai
    const activeSession = await Session.findOne({
      studentId,
      status: 'active',
    });
    if (activeSession) {
      return res.json({
        message: 'Melanjutkan sesi yang ada',
        session: activeSession,
      });
    }

    const newSession = await Session.create({ studentId });
    res.status(201).json(newSession);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 2. Simpan Jawaban Massal (C1 & C2)
export const submitAnswers = async (req, res) => {
  try {
    const { sessionId, answers } = req.body; // answers: [{ questionId, value }]

    // Map jawaban untuk menyertakan sessionId
    const formattedAnswers = answers.map((ans) => ({
      sessionId,
      questionId: ans.questionId,
      value: ans.value, // YA/BISA = 1, TIDAK = 0
    }));

    // Gunakan insertMany untuk efisiensi
    await Answer.insertMany(formattedAnswers);

    res.json({ message: 'Jawaban berhasil disimpan' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
