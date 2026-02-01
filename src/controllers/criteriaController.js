import Criteria from '../models/Criteria.js';

// Ambil bobot (Hanya ambil dokumen pertama)
export const getCriteria = async (req, res) => {
  try {
    let criteria = await Criteria.findOne();

    // Jika belum ada data sama sekali, buat data default
    if (!criteria) {
      criteria = await Criteria.create({ C1: 0.35, C2: 0.4, C3: 0.25 });
    }

    res.status(200).json(criteria);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update bobot
export const updateCriteria = async (req, res) => {
  try {
    const { C1, C2, C3 } = req.body;

    // Pastikan total bobot adalah 1 (100%) - Opsional tapi disarankan dalam TOPSIS
    if (C1 + C2 + C3 !== 1) {
      // return res.status(400).json({ message: "Total bobot harus berjumlah 1" });
    }

    const updated = await Criteria.findOneAndUpdate(
      {},
      { C1, C2, C3, updatedAt: Date.now() },
      { upsert: true, new: true },
    );

    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
