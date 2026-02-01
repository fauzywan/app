import Question from '../models/Question.js';

// Get All Questions with Filter
export const getQuestions = async (req, res) => {
  try {
    const { type, category } = req.query;
    let query = {};

    if (type) query.instrumentType = type; // C1 atau C2
    if (category) query.category = { $regex: category, $options: 'i' };

    const questions = await Question.find(query)
      .sort({
        instrumentType: 1,
        category: 1,
      })
      .populate('category');
    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const createQuestion = async (req, res) => {
  try {
    const { instrumentType, category, text } = req.body;

    // Validasi sederhana
    if (!instrumentType || !category || !text) {
      return res.status(400).json({ message: 'Semua field harus diisi' });
    }
    console.log(category);
    const newQuestion = await Question.create({
      instrumentType,
      category,
      text,
    });
    res.status(201).json(newQuestion);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update Question (Jika ada typo di pernyataan)
export const updateQuestion = async (req, res) => {
  try {
    const updated = await Question.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/**
 * @desc    Hapus soal berdasarkan ID
 * @access  Private (Admin Only)
 */
export const deleteQuestion = async (req, res) => {
  try {
    const { id } = req.params;

    // 1. Cari soal terlebih dahulu
    const question = await Question.findById(id);

    if (!question) {
      return res.status(404).json({ message: 'Soal tidak ditemukan' });
    }

    // 2. Lakukan penghapusan
    await Question.findByIdAndDelete(id);

    res.json({
      message: 'Soal berhasil dihapus',
      deletedId: id,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Gagal menghapus soal',
      error: error.message,
    });
  }
};
