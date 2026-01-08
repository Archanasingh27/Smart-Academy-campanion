import mongoose from 'mongoose';

const attendanceSchema = new mongoose.Schema({
  subject: { type: String, required: true },
  date: { type: Date, required: true },
  semester: { type: String, required: true },
  records: [
    {
      studentId: { type: String, required: true },
      name: { type: String, required: true },
      status: { type: String, enum: ['Present', 'Absent'], required: true }
    }
  ],
  faculty: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

export default mongoose.model('Attendance', attendanceSchema);