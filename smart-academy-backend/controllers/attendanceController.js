import Attendance from '../models/faculty/Attendance.js';

// POST: Create attendance for a subject on a date
export const createSubjectAttendance = async (req, res) => {
  try {
    const { subject, date, semester, records } = req.body;

    const attendance = new Attendance({
      subject,
      date,
      semester,
      records,
      faculty: req.user.id
    });

    const saved = await attendance.save();
    res.status(201).json({ message: 'Attendance recorded', attendance: saved });
  } catch (error) {
    console.error('Error saving attendance:', error);
    res.status(500).json({ message: 'Failed to save attendance' });
  }
};

// GET: Attendance by subject and date
export const getAttendanceBySubjectDate = async (req, res) => {
  try {
    const { subject, date } = req.query;
    const attendance = await Attendance.findOne({ subject, date: new Date(date) });
    if (!attendance) return res.status(404).json({ message: 'No attendance found' });
    res.json(attendance);
  } catch (error) {
    console.error('Error fetching attendance:', error);
    res.status(500).json({ message: 'Failed to fetch attendance' });
  }
};