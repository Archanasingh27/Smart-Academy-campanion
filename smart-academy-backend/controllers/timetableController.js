import Timetable from '../models/Timetable.js';

export const getAllTimetables = async (req, res) => {
  try {
    const timetables = await Timetable.find()
      .populate('faculty', 'fullName email')
      .sort({ day: 1, startTime: 1 });
    res.json(timetables);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching timetables', error: err.message });
  }
};

export const getTimetableById = async (req, res) => {
  try {
    const timetable = await Timetable.findById(req.params.id).populate('faculty', 'fullName email');
    if (!timetable) {
      return res.status(404).json({ message: 'Timetable entry not found' });
    }
    res.json(timetable);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching timetable', error: err.message });
  }
};

export const createTimetable = async (req, res) => {
  try {
    const { day, startTime, endTime, subject, courseCode, classroom, semester, department } = req.body;

    const timetable = new Timetable({
      day,
      startTime,
      endTime,
      subject,
      courseCode,
      classroom,
      semester,
      department,
      faculty: req.user.id,
    });

    await timetable.save();
    await timetable.populate('faculty', 'fullName email');

    res.status(201).json({ message: 'Timetable created successfully', timetable });
  } catch (err) {
    res.status(500).json({ message: 'Error creating timetable', error: err.message });
  }
};

export const updateTimetable = async (req, res) => {
  try {
    const { day, startTime, endTime, subject, courseCode, classroom, semester, department } = req.body;

    const timetable = await Timetable.findByIdAndUpdate(
      req.params.id,
      { day, startTime, endTime, subject, courseCode, classroom, semester, department, updatedAt: new Date() },
      { new: true }
    ).populate('faculty', 'fullName email');

    if (!timetable) {
      return res.status(404).json({ message: 'Timetable entry not found' });
    }

    res.json({ message: 'Timetable updated successfully', timetable });
  } catch (err) {
    res.status(500).json({ message: 'Error updating timetable', error: err.message });
  }
};

export const deleteTimetable = async (req, res) => {
  try {
    const timetable = await Timetable.findByIdAndDelete(req.params.id);
    if (!timetable) {
      return res.status(404).json({ message: 'Timetable entry not found' });
    }
    res.json({ message: 'Timetable deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting timetable', error: err.message });
  }
};
