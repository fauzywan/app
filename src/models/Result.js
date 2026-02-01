import mongoose from 'mongoose';

const resultSchema = new mongoose.Schema({
  userId: { type: String, required: true }, // NIM atau NISN
  name: { type: String, required: true },
  school: { type: String, required: true },
  // Menyimpan top 3 hasil rekomendasi
  topResults: [
    {
      majorName: String,
      score: Number,
      rank: Number,
    },
  ],
  // Menyimpan semua jawaban instrumen untuk audit/keperluan riset
  fullAnswers: [
    {
      categoryId: String,
      value: Number,
      instrumentType: String,
    },
  ],
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Result', resultSchema);
