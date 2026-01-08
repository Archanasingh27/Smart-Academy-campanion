import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectdb from './config/db.js';
import cookieParser from 'cookie-parser';

// ROUTES
import authRoutes from './routes/auth.js';
import studentRoutes from './routes/students.js';
import facultyRoutes from './routes/faculty.js';
import announcementRoutes from './routes/announcements.js';
import timetableRoutes from './routes/timetable.js';
import notesRoutes from './routes/notes.js';
import documentsRoutes from './routes/documents.js';
import messagesRoutes from './routes/messages.js';
import eventsRoutes from './routes/events.js';
import analyticsRoutes from './routes/analytics.js';

import assignmentRoutes from "./routes/assignmentRoutes.js";
import assignmentSubmitRoutes from "./routes/assignmentSubmitRoutes.js";
import attendanceRoutes from './routes/faculty/attendance.js'
import marksRoutes from './routes/faculty/marks.js'

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));

app.use(express.json());
app.use(cookieParser());

// STATIC FILES
app.use("/uploads", express.static("uploads"));

// ------------------- API ROUTES -------------------
app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/faculty", facultyRoutes);
app.use("/api/announcements", announcementRoutes);
app.use("/api/timetable", timetableRoutes);
app.use("/api/notes", notesRoutes);
app.use("/api/uploads", documentsRoutes);
app.use("/api/messages", messagesRoutes);
app.use("/api/events", eventsRoutes);

app.use("/api/analytics", analyticsRoutes);

// ✔ Correct routes for assignments
app.use("/api/assignments", assignmentRoutes);
app.use("/api/submissions", assignmentSubmitRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/faculty/marks", marksRoutes);
// ERROR HANDLER
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({
        message: "Internal server error",
        error: err.message
    });
});

app.listen(PORT, () => {
    connectdb();
    console.log(`Server running on port ${PORT}`);
});
