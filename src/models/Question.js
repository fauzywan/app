import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema({
  instrumentType: { type: String, enum: ['C1', 'C2'], required: true },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true,
  },
  text: { type: String, required: true },
});
export default mongoose.model('Question', questionSchema);
