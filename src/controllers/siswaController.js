import Student from '../models/Student.js';

export const updateSiswaProfile = async (req, res) => {
  try {
    // req.user.studentId didapatkan dari authMiddleware
    const { name, studentClass } = req.body;

    const updatedStudent = await Student.findByIdAndUpdate(
      req.user.studentId,
      { name, studentClass },
      { new: true, runValidators: true },
    );

    if (!updatedStudent) {
      return res.status(404).json({ message: 'Data siswa tidak ditemukan' });
    }

    res.json({
      message: 'Profil berhasil diperbarui',
      student: updatedStudent,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};
