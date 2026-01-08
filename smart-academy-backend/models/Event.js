// backend/models/Event.js
import mongoose from 'mongoose';

const attendeeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, required: true },
  name: { type: String },
  email: { type: String },
  comments: { type: String },
  role: { type: String, enum: ['student','faculty'] },
  registeredAt: { type: Date, default: Date.now },
  certificateUrl: { type: String }
});

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  location: { type: String },
  date: { type: String, required: true }, // YYYY-MM-DD
  time: { type: String, required: true }, // HH:mm
  capacity: { type: Number },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Faculty' },
  attendees: [attendeeSchema]
}, { timestamps: true });

export default mongoose.model('Event', eventSchema);
