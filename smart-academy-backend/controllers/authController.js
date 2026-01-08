import Student from '../models/Student.js';
import Faculty from '../models/Faculty.js';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';

const generateToken = (user, role) => {
  return jwt.sign(
    { id: user._id, email: user.email, role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

export const registerStudent = async (req, res) => {
  try {
    const { email, password, fullName, studentId } = req.body;

    if (!email || !password || !fullName || !studentId) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      return res.status(400).json({ message: 'Student already registered' });
    }

    const student = new Student({
      email,
      password,
      fullName,
      studentId,
    });

    await student.save();

    const token = generateToken(student, 'student');
    res.status(201).json({
      message: 'Student registered successfully',
      token,
      user: {
        id: student._id,
        email: student.email,
        fullName: student.fullName,
        role: 'student',
      },
    });
  } catch (err) {
    res.status(500).json({ message: 'Error registering student', error: err.message });
  }
};

export const registerFaculty = async (req, res) => {
  try {
    const { email, password, fullName, facultyId } = req.body;

    if (!email || !password || !fullName || !facultyId) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existingFaculty = await Faculty.findOne({ email });
    if (existingFaculty) {
      return res.status(400).json({ message: 'Faculty already registered' });
    }

    const faculty = new Faculty({
      email,
      password,
      fullName,
      facultyId,
    });

    await faculty.save();

    const token = generateToken(faculty, 'faculty');
    res.status(201).json({
      message: 'Faculty registered successfully',
      token,
      user: {
        id: faculty._id,
        email: faculty.email,
        fullName: faculty.fullName,
        role: 'faculty',
      },
    });
  } catch (err) {
    res.status(500).json({ message: 'Error registering faculty', error: err.message });
  }
};

export const loginStudent = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const student = await Student.findOne({ email });
    if (!student) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isPasswordValid = await student.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = generateToken(student, 'student');
    res.json({
      message: 'Login successful',
      token,
      user: {
        id: student._id,
        email: student.email,
        fullName: student.fullName,
        role: 'student',
      },
    });
  } catch (err) {
    res.status(500).json({ message: 'Error logging in', error: err.message });
  }
};

export const loginFaculty = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const faculty = await Faculty.findOne({ email });
    if (!faculty) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isPasswordValid = await faculty.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = generateToken(faculty, 'faculty');
    res.json({
      message: 'Login successful',
      token,
      user: {
        id: faculty._id,
        email: faculty.email,
        fullName: faculty.fullName,
        role: 'faculty',
      },
    });
  } catch (err) {
    res.status(500).json({ message: 'Error logging in', error: err.message });
  }
};

// Password reset (generate token)
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: 'Email is required' });

    // find in students or faculty
    let user = await Student.findOne({ email });
    let role = 'student';
    if (!user) {
      user = await Faculty.findOne({ email });
      role = 'faculty';
    }

    if (!user) return res.status(404).json({ message: 'No account found with that email' });

    const token = crypto.randomBytes(20).toString('hex');
    user.resetPasswordToken = token;
    user.resetPasswordExpires = Date.now() + 3600000; // 1 hour
    await user.save();

    // In production send email with token. For now return token for testing.
    res.json({ message: 'Password reset token generated', token, role });
  } catch (err) {
    res.status(500).json({ message: 'Error generating reset token', error: err.message });
  }
};

// Reset password using token
export const resetPassword = async (req, res) => {
  try {
    const { token, password } = req.body;
    if (!token || !password) return res.status(400).json({ message: 'Token and new password are required' });

    // find user by token in either collection
    let user = await Student.findOne({ resetPasswordToken: token, resetPasswordExpires: { $gt: Date.now() } });
    let role = 'student';
    if (!user) {
      user = await Faculty.findOne({ resetPasswordToken: token, resetPasswordExpires: { $gt: Date.now() } });
      role = 'faculty';
    }

    if (!user) return res.status(400).json({ message: 'Invalid or expired token' });

    user.password = password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    res.json({ message: 'Password has been reset successfully', role });
  } catch (err) {
    res.status(500).json({ message: 'Error resetting password', error: err.message });
  }
};
