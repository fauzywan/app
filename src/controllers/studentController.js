import Student from '../models/Student.js';
import Major from '../models/Major.js';

/**
 * @desc    Ambil data profil siswa yang sedang login (Me)
 */
export const getStudentProfile = async (req, res) => {
  try {
    const student = await Student.findById(req.user.studentId).populate(
      'preferredMajors',
    );
    if (!student)
      return res.status(404).json({ message: 'Siswa tidak ditemukan' });

    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @desc    Update Identitas Dasar (Nama & Kelas)
 */
export const updateStudentProfile = async (req, res) => {
  try {
    const { name, studentClass, academicScore, preferredMajors } = req.body;
    // Validasi nilai C3 (Akademik)
    if (academicScore < 0 || academicScore > 100) {
      return res
        .status(400)
        .json({ message: 'Nilai rata-rata rapor harus antara 0-100' });
    }
    console.log(req.body);
    // Update dokumen Student
    const updatedStudent = await Student.findByIdAndUpdate(
      req.user.studentId, // ID didapat dari middleware protect
      {
        $set: {
          name,
          academicScore,
          preferredMajors, // Array ID Jurusan
          class: studentClass,
        },
      },
      { new: true, runValidators: true },
    ).populate('preferredMajors'); // Agar response mengembalikan detail nama jurusan

    if (!updatedStudent) {
      return res.status(404).json({ message: 'Data siswa tidak ditemukan' });
    }

    res.json({
      message: 'Profil dan Kriteria SPK (C3 & C5) berhasil diperbarui',
      data: updatedStudent,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Gagal memperbarui profil',
      error: error.message,
    });
  }
};

/**
 * @desc    Update Data Akademik (C3) - Nilai Rapor
 */
export const updateAcademicData = async (req, res) => {
  try {
    const { averageScore } = req.body; // Input nilai 0-100

    const student = await Student.findByIdAndUpdate(
      req.user.studentId,
      { academicScore: averageScore },
      { new: true },
    );
    res.json({ message: 'Nilai akademik (C3) berhasil disimpan', student });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/**
 * @desc    Update Data Non-Akademik (C4) - Prestasi
 */
export const updateNonAcademicData = async (req, res) => {
  try {
    const { achievementName, level } = req.body;

    // Konversi Kualitatif ke Kuantitatif untuk matriks SPK
    let score = 0;
    switch (level) {
      case 'Nasional':
        score = 100;
        break;
      case 'Provinsi':
        score = 80;
        break;
      case 'Kabupaten/Kota':
        score = 60;
        break;
      case 'Sekolah':
        score = 40;
        break;
      default:
        score = 20;
    }

    const student = await Student.findByIdAndUpdate(
      req.user.studentId,
      {
        'nonAcademic.achievementName': achievementName,
        'nonAcademic.level': level,
        'nonAcademic.score': score,
      },
      { new: true },
    );
    res.json({ message: 'Data prestasi (C4) berhasil diperbarui', student });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/**
 * @desc    Update Preferensi Jurusan (C5)
 */
export const updatePreferences = async (req, res) => {
  try {
    const { majorIds } = req.body; // Array ID dari model Major [id1, id2, id3]

    // Validasi: Pastikan majorIds adalah array dan tidak kosong
    if (!Array.isArray(majorIds) || majorIds.length === 0) {
      return res
        .status(400)
        .json({ message: 'Pilih minimal satu jurusan preferensi' });
    }

    const student = await Student.findByIdAndUpdate(
      req.user.studentId,
      { preferredMajors: majorIds },
      { new: true },
    ).populate('preferredMajors');

    res.json({ message: 'Preferensi jurusan (C5) berhasil disimpan', student });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getAllStudent = async (req, res) => {
  return res.json(await Student.find());
};
export const updateStudentAcademicAndPref = async (req, res) => {
  try {
    const { academicScore, preferredMajors } = req.body;

    const updatedStudent = await Student.findByIdAndUpdate(
      req.user.studentId,
      {
        academicScore,
        preferredMajors, // Array of Major IDs
      },
      { new: true },
    ).populate('preferredMajors');

    res.json({
      message: 'Data akademik dan preferensi berhasil disimpan',
      data: updatedStudent,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Gagal update data', error: error.message });
  }
};
