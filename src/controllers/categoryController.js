import Category from '../models/Category.js';

// Ambil semua kategori
export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({
      instrumentType: 1,
      name: 1,
    });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Tambah kategori baru (Misal: Keagamaan, Teknologi, dll)
export const createCategory = async (req, res) => {
  try {
    const { name, instrumentType, description } = req.body;
    const categoryExists = await Category.findOne({ name });

    if (categoryExists) {
      return res.status(400).json({ message: 'Kategori sudah ada' });
    }

    const category = await Category.create({
      name,
      instrumentType,
      description,
    });
    res.status(201).json(category);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Hapus kategori
export const getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Kategori tidak ditemukan' });
    }
    res.status(200).json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const updateCategory = async (req, res) => {
  try {
    // 1. Gunakan req.body secara langsung, findByIdAndUpdate akan memetakan field-nya
    // 2. Tambahkan opsi { new: true } agar data yang dikembalikan adalah data yang sudah diupdate
    const updatedData = await Category.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true },
    );

    if (!updatedData) {
      return res.status(404).json({ message: 'Kategori tidak ditemukan' });
    }

    // 3. Sesuaikan pesan respon agar tidak membingungkan (tadi tertulis dihapus)
    res.json({
      message: 'Kategori berhasil diperbarui',
      data: updatedData,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const deleteCategory = async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: 'Kategori berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
