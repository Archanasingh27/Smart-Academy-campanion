import mongoose from 'mongoose';

const uploadSchema = new mongoose.Schema({
  title: { type: String },
  description: { type: String },
  fileUrl: { type: String, required: true },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  reviewed: { type: Boolean, default: false },
  reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Faculty' },
  reviewNotes: { type: String },
}, { timestamps: true });

export default mongoose.model('Upload', uploadSchema);
