import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import upload from "../middleware/upload.js";
import { getAllNotes, createNote, getNotesByFaculty, deleteNote } from '../controllers/notesController.js';

const router = express.Router();

router.get('/', getAllNotes);
router.get('/faculty/:facultyId', getNotesByFaculty);

// FILE UPLOAD ROUTE FOR NOTES
router.post(
  "/upload",
  authenticate,
  authorize(["faculty"]),
  upload.single("noteFile"),
  createNote
);

router.delete('/:id', authenticate, authorize(['faculty']), deleteNote);

export default router;
