import Upload from '../models/Upload.js';

export const uploadDocument = async (req, res) => {
  try {
    const { title, description } = req.body;
    const fileUrl = req.file ? `/uploads/${req.file.filename}` : req.body.fileUrl;
    const upload = new Upload({ title, description, fileUrl, uploadedBy: req.user.id });
    await upload.save();
    res.status(201).json({ message: 'Document uploaded', upload });
  } catch (err) {
    res.status(500).json({ message: 'Error uploading document', error: err.message });
  }
};

export const getAllUploads = async (req, res) => {
  try {
    const uploads = await Upload.find().populate('uploadedBy', 'fullName email').sort({ createdAt: -1 });
    res.json(uploads);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching uploads', error: err.message });
  }
};

export const getUploadsByStudent = async (req, res) => {
  try {
    const uploads = await Upload.find({ uploadedBy: req.params.studentId }).sort({ createdAt: -1 });
    res.json(uploads);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching student uploads', error: err.message });
  }
};

export const reviewUpload = async (req, res) => {
  try {
    const { reviewed, reviewNotes } = req.body;
    const upload = await Upload.findByIdAndUpdate(req.params.id, { reviewed, reviewNotes, reviewedBy: req.user.id }, { new: true });
    if (!upload) return res.status(404).json({ message: 'Upload not found' });
    res.json({ message: 'Upload reviewed', upload });
  } catch (err) {
    res.status(500).json({ message: 'Error reviewing upload', error: err.message });
  }
};
