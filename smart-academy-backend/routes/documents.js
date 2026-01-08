import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import upload from '../middleware/upload.js';
import { uploadDocument, getAllUploads, getUploadsByStudent, reviewUpload } from '../controllers/documentsController.js';

const router = express.Router();

router.get('/', authenticate, authorize(['faculty']), getAllUploads);
router.get('/student/:studentId', authenticate, getUploadsByStudent);
router.post('/', authenticate, upload.single('file'), uploadDocument);
router.put('/review/:id', authenticate, authorize(['faculty']), reviewUpload);

export default router;
