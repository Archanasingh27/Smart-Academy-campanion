import express from 'express';
import { getAllFaculty, getFacultyById, updateFaculty, deleteFaculty, getFacultyDashboard } from '../controllers/facultyController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// Specific routes MUST come before generic /:id route
router.get('/dashboard/faculty', authenticate, authorize(['faculty']), getFacultyDashboard);
router.get('/', getAllFaculty);
router.get('/:id', getFacultyById);
router.put('/:id', authenticate, authorize(['faculty', 'admin']), updateFaculty);
router.delete('/:id', authenticate, authorize(['admin']), deleteFaculty);

export default router;
