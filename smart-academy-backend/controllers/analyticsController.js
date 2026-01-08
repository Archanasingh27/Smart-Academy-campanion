import Attendance from '../models/faculty/Attendance.js';
import Marks from '../models/faculty/Marks.js';
import Student from '../models/Student.js';

export const getSummary = async (req, res) => {
  try {
    const studentCount = await Student.countDocuments();
    const avgAttendance = await Attendance.aggregate([
      { $group: { _id: null, avg: { $avg: '$attendancePercentage' } } }
    ]);
    const avgMarks = await Marks.aggregate([
      { $group: { _id: null, avg: { $avg: '$marks' } } }
    ]);

    res.json({
      studentCount,
      avgAttendance: avgAttendance[0]?.avg || 0,
      avgMarks: avgMarks[0]?.avg || 0,
    });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching analytics', error: err.message });
  }
};
