import express from 'express';
import { getAllAnnouncements, getAnnouncementById, createAnnouncement, updateAnnouncement, deleteAnnouncement } from '../controllers/announcementController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getAllAnnouncements);
router.get('/:id', getAnnouncementById);
router.post('/', authenticate, authorize(['faculty', 'admin']), createAnnouncement);
router.put('/:id', authenticate, authorize(['faculty', 'admin']), updateAnnouncement);
router.delete('/:id', authenticate, authorize(['faculty', 'admin']), deleteAnnouncement);

export default router;
