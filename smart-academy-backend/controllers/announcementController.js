import Announcement from '../models/Announcement.js';

export const getAllAnnouncements = async (req, res) => {
  try {
    const announcements = await Announcement.find()
      .populate('createdBy', 'fullName email')
      .sort({ createdAt: -1 });
    res.json(announcements);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching announcements', error: err.message });
  }
};

export const getAnnouncementById = async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id).populate('createdBy', 'fullName email');
    if (!announcement) {
      return res.status(404).json({ message: 'Announcement not found' });
    }
    res.json(announcement);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching announcement', error: err.message });
  }
};

export const createAnnouncement = async (req, res) => {
  try {
    const { title, description, category, date, priority } = req.body;

    const announcement = new Announcement({
      title,
      description,
      category,
      date,
      priority,
      createdBy: req.user.id,
    });

    await announcement.save();
    await announcement.populate('createdBy', 'fullName email');

    res.status(201).json({ message: 'Announcement created successfully', announcement });
  } catch (err) {
    res.status(500).json({ message: 'Error creating announcement', error: err.message });
  }
};

export const updateAnnouncement = async (req, res) => {
  try {
    const { title, description, category, date, priority } = req.body;

    const announcement = await Announcement.findByIdAndUpdate(
      req.params.id,
      { title, description, category, date, priority, updatedAt: new Date() },
      { new: true }
    ).populate('createdBy', 'fullName email');

    if (!announcement) {
      return res.status(404).json({ message: 'Announcement not found' });
    }

    res.json({ message: 'Announcement updated successfully', announcement });
  } catch (err) {
    res.status(500).json({ message: 'Error updating announcement', error: err.message });
  }
};

export const deleteAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.findByIdAndDelete(req.params.id);
    if (!announcement) {
      return res.status(404).json({ message: 'Announcement not found' });
    }
    res.json({ message: 'Announcement deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting announcement', error: err.message });
  }
};
