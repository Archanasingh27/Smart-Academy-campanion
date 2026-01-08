import Assignment from "../models/Assignment.js";

export const createAssignment = async (req, res) => {
  try {
    const { title, description, dueDate } = req.body;

    const fileUrl = req.file ? `/uploads/${req.file.filename}` : null;

    const assignment = new Assignment({
      title,
      description,
      dueDate,
      fileUrl,
      createdBy: req.user.id,
    });

    await assignment.save();

    res.status(201).json({ message: "Assignment created", assignment });
  } catch (err) {
    res.status(500).json({ message: "Error creating assignment", error: err.message });
  }
};


export const uploadAssignment = async (req, res) => {
  try {
    const { title, description, startDate, endDate } = req.body;

    const assignment = new Assignment({
      title,
      description,
      startDate,
      endDate,
      createdBy: req.user.id,
      fileUrl: `/uploads/${req.file.filename}`
    });

    await assignment.save();
    res.status(201).json(assignment);
  } catch (err) {
    res.status(500).json({ message: "Error uploading assignment", error: err.message });
  }
};

export const getAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find().sort({ createdAt: -1 });
    res.json(assignments);
  } catch (err) {
    res.status(500).json({ message: "Error fetching assignments", error: err.message });
  }
};
