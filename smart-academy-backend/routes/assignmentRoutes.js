import express from "express";
import { authenticate, authorize } from "../middleware/auth.js";
import upload from "../middleware/upload.js";
import {
  createAssignment,
  getAssignments,
  uploadAssignment
} from "../controllers/assignmentController.js";

const router = express.Router();

// Create assignment (faculty)
router.post(
  "/create",
  authenticate,
  authorize(["faculty"]),
  upload.single("file"),
  createAssignment
);

// Upload assignment (faculty file upload)
router.post(
  "/upload",
  authenticate,
  authorize(["faculty"]),
  upload.single("assignmentFile"),
  uploadAssignment
);

// Get all assignments
router.get("/", authenticate, getAssignments);

export default router;
