import Upload from "../models/Upload.js";

export const submitAssignment = async (req, res) => {
  try {
    const assignmentId = req.params.assignmentId;

    if (!req.file) {
      return res.status(400).json({ message: "File is required" });
    }

    const fileUrl = `/uploads/${req.file.filename}`;

    const upload = new Upload({
      title: "Assignment Submission",
      description: `Submitted for assignment ID: ${assignmentId}`,
      fileUrl,
      uploadedBy: req.user.id,
      assignmentId,
    });

    await upload.save();

    res.status(201).json({ message: "Assignment submitted", upload });

  } catch (err) {
    res.status(500).json({ message: "Error submitting", error: err.message });
  }
};
