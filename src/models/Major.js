import mongoose from 'mongoose';

const MajorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    // Menggunakan Array of ObjectIds agar satu jurusan bisa punya banyak kategori
    categories: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
      },
    ],
  },
  { timestamps: true },
);

export default mongoose.model('Major', MajorSchema);
