import Note from '../models/Note.js';

export const getAllNotes = async (req, res) => {
  try {
    const notes = await Note.find().populate('createdBy', 'fullName email').sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching notes', error: err.message });
  }
};

export const createNote = async (req, res) => {
  try {
    const fileUrl = `/uploads/notes/${req.file.filename}`;


    const note = new Note({
      title: req.body.title,
      description: req.body.description || "",
      fileUrl,
      createdBy: req.user.id
    });

    await note.save();
    res.status(201).json(note);

  } catch (err) {
    res.status(500).json({ message: "Error creating note", error: err.message });
  }
};


export const getNotesByFaculty = async (req, res) => {
  try {
    const notes = await Note.find({ createdBy: req.params.facultyId }).sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching faculty notes', error: err.message });
  }
};

export const deleteNote = async (req, res) => {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);
    if (!note) return res.status(404).json({ message: 'Note not found' });
    res.json({ message: 'Note deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting note', error: err.message });
  }
};
