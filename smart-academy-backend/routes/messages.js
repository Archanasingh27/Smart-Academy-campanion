import express from 'express';
import { authenticate } from '../middleware/auth.js';
import { createConversation, getConversationsForUser, sendMessage, getMessages } from '../controllers/messagesController.js';

const router = express.Router();

router.post('/conversations', authenticate, createConversation);
router.get('/conversations', authenticate, getConversationsForUser);
router.post('/messages', authenticate, sendMessage);
router.get('/messages/:conversationId', authenticate, getMessages);

export default router;
