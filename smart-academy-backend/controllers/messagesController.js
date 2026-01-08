import Conversation from '../models/Conversation.js';
import Message from '../models/Message.js';

export const createConversation = async (req, res) => {
  try {
    const { participants } = req.body; // array of userIds
    const conv = new Conversation({ participants });
    await conv.save();
    res.status(201).json(conv);
  } catch (err) {
    res.status(500).json({ message: 'Error creating conversation', error: err.message });
  }
};

export const getConversationsForUser = async (req, res) => {
  try {
    const userId = req.user.id;
    const convs = await Conversation.find({ participants: userId }).sort({ updatedAt: -1 });
    res.json(convs);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching conversations', error: err.message });
  }
};

export const sendMessage = async (req, res) => {
  try {
    const { conversationId, text, attachments } = req.body;
    const message = new Message({ conversation: conversationId, sender: req.user.id, text, attachments });
    await message.save();
    res.status(201).json(message);
  } catch (err) {
    res.status(500).json({ message: 'Error sending message', error: err.message });
  }
};

export const getMessages = async (req, res) => {
  try {
    const convId = req.params.conversationId;
    const messages = await Message.find({ conversation: convId }).sort({ createdAt: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching messages', error: err.message });
  }
};
