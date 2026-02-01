import Major from '../models/Major.js';

// GET ALL MAJORS
export const getAllMajors = async (req, res) => {
  try {
    // Populate ke field 'categories' (plural) untuk mengambil nama-nama kategori
    const majors = await Major.find().populate('categories', [
      'name',
      'instrumentType',
    ]);

    // Menambahkan field tambahan agar frontend lebih mudah menampilkan nama kategori
    const sanitizedMajors = majors.map((m) => ({
      ...m._doc,
      // Kita gabungkan nama-nama kategori menjadi satu string atau array nama
      categoryNames:
        m.categories && m.categories.length > 0
          ? m.categories.map((cat) => cat.name)
          : ['Uncategorized'],
    }));

    res.status(200).json(sanitizedMajors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const getMajorById = async (req, res) => {
  try {
    const major = await Major.findById(req.params.id);

    if (!major)
      return res.status(404).json({ message: 'Major tidak ditemukan' });

    res.status(200).json({ data: major, message: 'success' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const createMajor = async (req, res) => {
  const { name, categories, description } = req.body;
  try {
    // categories di sini adalah array ID: ["ID_1", "ID_2"]
    const newMajor = new Major({
      name,
      categories,
      description,
    });

    await newMajor.save();

    // Kembalikan data yang sudah di-populate agar frontend bisa langsung nampilin nama kategori
    const populatedMajor = await Major.findById(newMajor._id).populate(
      'categories',
      'name',
    );

    res.status(201).json(populatedMajor);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// UPDATE MAJOR (Perbarui Jurusan)
export const updateMajor = async (req, res) => {
  const { name, categories, description } = req.body;
  try {
    const updatedMajor = await Major.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          name,
          categories, // Array baru akan menggantikan yang lama
          description,
        },
      },
      { new: true }, // Mengembalikan data terbaru setelah diubah
    ).populate('categories', 'name');

    if (!updatedMajor) {
      return res.status(404).json({ message: 'Jurusan tidak ditemukan' });
    }

    res.json(updatedMajor);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE MAJOR (Hapus Jurusan)
export const deleteMajor = async (req, res) => {
  try {
    // 1. Cari dan hapus berdasarkan ID yang dikirim dari params
    const deletedMajor = await Major.findByIdAndDelete(req.params.id);

    // 2. Jika ID tidak ditemukan, beri respon 404
    if (!deletedMajor) {
      return res.status(404).json({
        success: false,
        message: 'Gagal menghapus: Jurusan tidak ditemukan',
      });
    }

    // 3. Respon sukses
    res.status(200).json({
      success: true,
      message: `Jurusan ${deletedMajor.name} berhasil dihapus dari sistem`,
    });
  } catch (error) {
    // 4. Tangani error server atau ID yang tidak valid
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan pada server saat menghapus data',
      error: error.message,
    });
  }
};
