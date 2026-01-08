import express from 'express';
import { getAllStudents, getStudentById, updateStudent, deleteStudent, getStudentDashboard, getStudentProgress } from '../controllers/studentController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// Protected routes (require authentication)
router.get('/dashboard/student', authenticate, authorize(['student']), getStudentDashboard);
router.get('/progress', authenticate, authorize(['student']), getStudentProgress);

// Standard CRUD routes
router.get('/', getAllStudents);
router.get('/:id', getStudentById);
router.put('/:id', authenticate, authorize(['student', 'admin']), updateStudent);
router.delete('/:id', authenticate, authorize(['admin']), deleteStudent);

export default router;
