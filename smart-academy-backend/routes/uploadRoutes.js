import express from "express";
import multer from "multer";
import { authenticate, authorize } from "../middleware/auth.js";

import { submitAssignment } from "../controllers/uploadController.js";

const router = express.Router();

// multer config
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// submit assignment or resubmission
router.post("/submit", authMiddleware, upload.single("file"), submitAssignment);

export default router;
