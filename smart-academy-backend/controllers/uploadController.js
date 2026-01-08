import Upload from "../models/Upload.js";

// ------------------------ SUBMIT ASSIGNMENT ------------------------
export const submitAssignment = async (req, res) => {
  try {
    const { assignmentId } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "File is required" });
    }

    // check previous attempts
    const lastSubmission = await Upload.findOne({
      assignmentId,
      uploadedBy: req.user.id,
    }).sort({ attempt: -1 });

    const attemptNumber = lastSubmission ? lastSubmission.attempt + 1 : 1;

    const upload = new Upload({
      assignmentId,
      title: "Assignment Submission",
      description: `Submission for assignment ID: ${assignmentId}`,
      fileUrl: `/uploads/${req.file.filename}`,
      uploadedBy: req.user.id,
      attempt: attemptNumber,
    });

    await upload.save();

    res.status(201).json({
      message: "Assignment submitted successfully",
      upload,
    });

  } catch (err) {
    res.status(500).json({
      message: "Error submitting assignment",
      error: err.message,
    });
  }
};
