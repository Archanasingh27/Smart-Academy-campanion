// backend/controllers/eventsController.js
import Event from "../models/Event.js";

// GET /api/events
export const getAllEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ createdAt: -1 }).populate('createdBy', 'fullName email');
    res.json(events);
  } catch (err) {
    console.error("GET ALL EVENTS ERROR:", err);
    res.status(500).json({ message: "Error fetching events", error: err.message });
  }
};

// GET /api/events/:id
export const getEventById = async (req, res) => {
  try {
    const ev = await Event.findById(req.params.id).populate('createdBy', 'fullName email');
    if (!ev) return res.status(404).json({ message: 'Event not found' });
    res.json(ev);
  } catch (err) {
    console.error("GET EVENT BY ID ERROR:", err);
    res.status(500).json({ message: 'Error fetching event', error: err.message });
  }
};

// POST /api/events  (faculty)
export const createEvent = async (req, res) => {
  try {
    const { title, description, date, time, location, capacity } = req.body;
    if (!title || !date || !time) return res.status(400).json({ message: 'title, date and time are required' });

    const event = new Event({
      title, description, date, time, location, capacity,
      createdBy: req.user.id
    });

    await event.save();
    await event.populate('createdBy', 'fullName email');

    res.status(201).json(event);
  } catch (err) {
    console.error("CREATE EVENT ERROR:", err);
    res.status(500).json({ message: 'Error creating event', error: err.message });
  }
};

// PUT /api/events/:id (faculty - only creator or faculty role allowed by middleware)
export const updateEvent = async (req, res) => {
  try {
    const updates = req.body;
    const ev = await Event.findByIdAndUpdate(req.params.id, updates, { new: true }).populate('createdBy', 'fullName email');
    if (!ev) return res.status(404).json({ message: 'Event not found' });
    res.json(ev);
  } catch (err) {
    console.error("UPDATE EVENT ERROR:", err);
    res.status(500).json({ message: 'Error updating event', error: err.message });
  }
};

// DELETE /api/events/:id (faculty)
export const deleteEvent = async (req, res) => {
  try {
    const ev = await Event.findByIdAndDelete(req.params.id);
    if (!ev) return res.status(404).json({ message: 'Event not found' });
    res.json({ message: 'Event deleted' });
  } catch (err) {
    console.error("DELETE EVENT ERROR:", err);
    res.status(500).json({ message: 'Error deleting event', error: err.message });
  }
};

// POST /api/events/:id/register  (students)
export const registerForEvent = async (req, res) => {
  try {
    const ev = await Event.findById(req.params.id);
    if (!ev) return res.status(404).json({ message: 'Event not found' });

    // capacity check
    if (ev.capacity && ev.attendees.length >= ev.capacity) {
      return res.status(400).json({ message: 'Event is full' });
    }

    // check if already registered (by userId)
    const already = ev.attendees.find(a => a.userId?.toString() === req.user.id);
    if (already) return res.status(400).json({ message: 'Already registered' });

    // allow optional form fields (name, email, comments) sent from frontend
    const { name, email, comments } = req.body;

    ev.attendees.push({
      userId: req.user.id,
      name: name || req.user.fullName || req.user.email || '',
      email: email || req.user.email || '',
      comments: comments || '',
      role: req.user.role || 'student'
    });

    await ev.save();
    res.json({ message: 'Registered for event', event: ev });
  } catch (err) {
    console.error("REGISTER ERROR:", err);
    res.status(500).json({ message: 'Error registering for event', error: err.message });
  }
};

// GET /api/events/:id/registrations  (faculty)
export const getRegistrations = async (req, res) => {
  try {
    const ev = await Event.findById(req.params.id).populate('attendees.userId', 'fullName email');
    if (!ev) return res.status(404).json({ message: 'Event not found' });
    res.json(ev.attendees);
  } catch (err) {
    console.error("GET REGISTRATIONS ERROR:", err);
    res.status(500).json({ message: 'Error fetching registrations', error: err.message });
  }
};
