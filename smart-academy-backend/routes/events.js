// backend/routes/events.js
import express from 'express';
import {
  getAllEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  registerForEvent,
  getRegistrations
} from '../controllers/eventsController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getAllEvents);
router.get('/:id', getEventById);

// Student register
router.post('/:id/register', authenticate, registerForEvent);

// Faculty only routes
router.post('/', authenticate, authorize(['faculty']), createEvent);
router.put('/:id', authenticate, authorize(['faculty']), updateEvent);
router.delete('/:id', authenticate, authorize(['faculty']), deleteEvent);

// View registrations (faculty)
router.get('/:id/registrations', authenticate, authorize(['faculty']), getRegistrations);

export default router;
