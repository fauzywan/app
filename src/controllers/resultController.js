import Result from '../models/Result.js';

export const saveResult = async (req, res) => {
  try {
    const { userId, name, school, topResults, fullAnswers } = req.body;

    // Optional: Hapus hasil lama jika user yang sama (NIM sama) tes ulang
    // await Result.deleteMany({ userId });

    const newResult = new Result({
      userId,
      name,
      school,
      topResults,
      fullAnswers,
    });

    await newResult.save();

    res.status(201).json({
      success: true,
      message: 'Hasil analisis berhasil diarsipkan.',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Gagal menyimpan hasil.',
      error: error.message,
    });
  }
};

export const getAllResults = async (req, res) => {
  try {
    const results = await Result.find().sort({ createdAt: -1 });
    res.status(200).json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
