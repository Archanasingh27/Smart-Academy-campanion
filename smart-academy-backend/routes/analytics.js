import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import { getSummary } from '../controllers/analyticsController.js';

const router = express.Router();

router.get('/summary', authenticate, authorize(['faculty','student']), getSummary);

export default router;
