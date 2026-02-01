import mongoose from 'mongoose';

const criteriaSchema = new mongoose.Schema({
  C1: { type: Number, required: true, default: 0.35 },
  C2: { type: Number, required: true, default: 0.4 },
  C3: { type: Number, required: true, default: 0.25 },
  updatedAt: { type: Date, default: Date.now },
});

export default mongoose.model('Criteria', criteriaSchema);
