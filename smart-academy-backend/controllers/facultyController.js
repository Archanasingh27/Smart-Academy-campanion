import Faculty from '../models/Faculty.js';
import Note from '../models/Note.js';
import Upload from '../models/Upload.js';
import Announcement from '../models/Announcement.js';

export const getFacultyDashboard = async (req, res) => {
  try {
    const facultyId = req.user.id;
    
    // Get recent notes/uploads by this faculty
    const recentUploads = await Note.find({ createdBy: facultyId })
      .sort({ createdAt: -1 })
      .limit(5)
      .lean();

    // Get student documents pending review
    const pendingReviews = await Upload.find({ reviewed: false })
      .sort({ createdAt: -1 })
      .limit(5)
      .lean();

    // Mock timetable for now (would come from Timetable model)
    const upcomingTimetable = [
      { id: 1, time: '9:00 AM', class: 'Class A' },
      { id: 2, time: '11:00 AM', class: 'Class B' },
      { id: 3, time: '2:00 PM', class: 'Class C' }
    ];

    // Mock stats (would be aggregated from real data)
    const attendanceStats = [
      { name: 'Present', value: 85 },
      { name: 'Absent', value: 15 }
    ];

    const performance = [
      { name: 'Mon', students: 120 },
      { name: 'Tue', students: 132 },
      { name: 'Wed', students: 101 },
      { name: 'Thu', students: 98 },
      { name: 'Fri', students: 99 }
    ];

    const marksDistribution = [
      { name: 'Excellent (90-100)', students: 25 },
      { name: 'Good (75-89)', students: 45 },
      { name: 'Average (60-74)', students: 20 },
      { name: 'Below Average (< 60)', students: 10 }
    ];

    // Get recent announcements
    const notifications = await Announcement.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('title description createdAt')
      .lean();

    res.json({
      recentUploads: recentUploads.map(u => ({ id: u._id, file: u.title })),
      upcomingTimetable,
      attendanceStats,
      performance,
      marksDistribution,
      notifications: notifications.map(n => ({ id: n._id, title: n.title, message: n.description }))
    });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching dashboard data', error: err.message });
  }
};

export const getAllFaculty = async (req, res) => {
  try {
    const faculty = await Faculty.find().select('-password');
    res.json(faculty);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching faculty', error: err.message });
  }
};

export const getFacultyById = async (req, res) => {
  try {
    const faculty = await Faculty.findById(req.params.id).select('-password');
    if (!faculty) {
      return res.status(404).json({ message: 'Faculty not found' });
    }
    res.json(faculty);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching faculty', error: err.message });
  }
};

export const updateFaculty = async (req, res) => {
  try {
    const { fullName, department, designation, specialization, phoneNumber, officeNumber, qualifications } = req.body;

    const faculty = await Faculty.findByIdAndUpdate(
      req.params.id,
      { fullName, department, designation, specialization, phoneNumber, officeNumber, qualifications, updatedAt: new Date() },
      { new: true }
    ).select('-password');

    if (!faculty) {
      return res.status(404).json({ message: 'Faculty not found' });
    }

    res.json({ message: 'Faculty updated successfully', faculty });
  } catch (err) {
    res.status(500).json({ message: 'Error updating faculty', error: err.message });
  }
};

export const deleteFaculty = async (req, res) => {
  try {
    const faculty = await Faculty.findByIdAndDelete(req.params.id);
    if (!faculty) {
      return res.status(404).json({ message: 'Faculty not found' });
    }
    res.json({ message: 'Faculty deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting faculty', error: err.message });
  }
};
