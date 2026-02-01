import User from '../models/User.js';
import Student from '../models/Student.js';
import jwt from 'jsonwebtoken';

export const register = async (req, res) => {
  try {
    const { nisn, name, studentClass, password } = req.body;

    const existingUser = await User.findOne({ username: nisn });
    if (existingUser)
      return res.status(400).json({ message: 'NISN sudah terdaftar' });

    const newStudent = await Student.create({
      nisn,
      name,
      class: studentClass,
    });

    const newUser = await User.create({
      username: nisn,
      password,
      role: 'siswa',
      studentId: newStudent._id,
    });

    newStudent.userId = newUser._id;
    await newStudent.save();

    res.status(201).json({ message: 'Registrasi berhasil' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username }).populate('studentId');
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Kredensial salah' });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role, studentId: user.studentId },
      process.env.JWT_SECRET,
      { expiresIn: '1d' },
    );

    res.json({
      message: 'Login berhasil',
      token: token,
      user: {
        username: user.username,
        role: user.role,

        student: user.studentId
          ? {
              name: user.studentId.name,
              class: user.studentId.class,
            }
          : null,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
