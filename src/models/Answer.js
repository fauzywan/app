import mongoose from 'mongoose';

const answerSchema = new mongoose.Schema(
  {
    sessionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Session',
      required: true,
    },
    questionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Question',
      required: true,
    },
    // YA/BISA = 1, TIDAK/TIDAK BISA = 0 [cite: 19, 23]
    value: { type: Number, required: true },
  },
  { timestamps: true },
);

export default mongoose.model('Answer', answerSchema);
