import mongoose from 'mongoose';

const sessionSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    status: { type: String, enum: ['active', 'completed'], default: 'active' },

    // Data C3 (Akademik) & C4 (Non-Akademik)
    academicScore: { type: Number, default: 0 }, // Rata-rata rapor
    nonAcademicScore: { type: Number, default: 0 }, // Skor prestasi

    // Data C5 (Preferensi Jurusan)
    // Contoh: [{ majorName: 'RPL', rank: 1, score: 100 }]
    preferences: [
      {
        majorName: String,
        rank: Number,
        score: Number,
      },
    ],

    // Tempat menyimpan hasil akhir perhitungan SPK
    results: {
      saw: mongoose.Schema.Types.Mixed,
      topsis: mongoose.Schema.Types.Mixed,
    },
  },
  { timestamps: true },
);

export default mongoose.model('Session', sessionSchema);
