import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  instrumentType: { type: String, enum: ['C1', 'C2'], required: true },
  description: { type: String },
});

export default mongoose.model('Category', categorySchema);
