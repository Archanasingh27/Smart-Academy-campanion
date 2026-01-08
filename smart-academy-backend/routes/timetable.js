import express from 'express';
import { getAllTimetables, getTimetableById, createTimetable, updateTimetable, deleteTimetable } from '../controllers/timetableController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getAllTimetables);
router.get('/:id', getTimetableById);
router.post('/', authenticate, authorize(['faculty', 'admin']), createTimetable);
router.put('/:id', authenticate, authorize(['faculty', 'admin']), updateTimetable);
router.delete('/:id', authenticate, authorize(['faculty', 'admin']), deleteTimetable);

export default router;
