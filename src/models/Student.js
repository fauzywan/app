import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema(
  {
    nisn: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    class: { type: String, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    academicScore: {
      type: Number,
      default: 0,
    },

    preferredMajors: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Major',
      },
    ],

    isProfileComplete: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

export default mongoose.model('Student', studentSchema);
