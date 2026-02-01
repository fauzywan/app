import mongoose from 'mongoose';

const testResultSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true,
  },
  // Map digunakan karena jumlah kategori bisa dinamis (misal: RPL, TKJ, dll)
  categoryScores: {
    type: Map,
    of: Number,
  },
  totalC1: { type: Number, default: 0 },
  totalC2: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('TestResult', testResultSchema);
