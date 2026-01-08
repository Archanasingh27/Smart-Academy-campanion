import mongoose from 'mongoose';

const conversationSchema = new mongoose.Schema({
  participants: [
    { type: mongoose.Schema.Types.ObjectId, refPath: 'participantsRef' }
  ],
  participantsRef: { type: String },
}, { timestamps: true });

export default mongoose.model('Conversation', conversationSchema);
