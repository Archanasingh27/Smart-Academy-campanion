import express from 'express';
import { createSubjectAttendance, getAttendanceBySubjectDate } from '../../controllers/attendanceController.js';
import { authenticate, authorize } from '../../middleware/auth.js';

const router = express.Router();

router.post('/', authenticate, authorize(['faculty']), createSubjectAttendance);
router.get('/', authenticate, authorize(['faculty']), getAttendanceBySubjectDate);

export default router;