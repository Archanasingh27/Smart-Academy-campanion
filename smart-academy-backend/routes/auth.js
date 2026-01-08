import express from 'express';
import { registerStudent, registerFaculty, loginStudent, loginFaculty, forgotPassword, resetPassword } from '../controllers/authController.js';

const router = express.Router();

router.post('/register-student', registerStudent);
router.post('/register-faculty', registerFaculty);
router.post('/login-student', loginStudent);
router.post('/login-faculty', loginFaculty);
router.post('/forgot', forgotPassword);
router.post('/reset', resetPassword);

export default router;
