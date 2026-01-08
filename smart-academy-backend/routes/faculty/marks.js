import express from 'express';
import { submitSubjectMarks } from '../../controllers/marksController.js';
import { authenticate, authorize } from '../../middleware/auth.js';

const router = express.Router();

router.post('/subject', authenticate, authorize(['faculty']), submitSubjectMarks);

export default router;