import express from "express";
import upload from "../middleware/upload.js";
import { authenticate } from "../middleware/auth.js";
import { submitAssignment } from "../controllers/assignmentSubmitController.js";

const router = express.Router();

// MUST MATCH FRONTEND
router.post(
  "/submit/:assignmentId",
  authenticate,
  upload.single("file"),
  submitAssignment
);

export default router;
