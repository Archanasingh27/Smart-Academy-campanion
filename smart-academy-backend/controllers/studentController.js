import Student from '../models/Student.js';

export const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().select('-password');
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching students', error: err.message });
  }
};

export const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).select('-password');
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching student', error: err.message });
  }
};

export const updateStudent = async (req, res) => {
  try {
    const { fullName, department, semester, phoneNumber, address, dateOfBirth } = req.body;

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { fullName, department, semester, phoneNumber, address, dateOfBirth, updatedAt: new Date() },
      { new: true }
    ).select('-password');

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json({ message: 'Student updated successfully', student });
  } catch (err) {
    res.status(500).json({ message: 'Error updating student', error: err.message });
  }
};

export const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json({ message: 'Student deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting student', error: err.message });
  }
};

export const getStudentDashboard = async (req, res) => {
  try {
    const studentId = req.user.id;
    const student = await Student.findById(studentId).select('-password');
    
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    // Return student dashboard with basic stats
    res.json({
      profile: {
        id: student._id,
        fullName: student.fullName,
        email: student.email,
        department: student.department,
        semester: student.semester,
        phoneNumber: student.phoneNumber,
        address: student.address,
        dateOfBirth: student.dateOfBirth,
      },
      stats: {
        enrolledCourses: student.semester ? parseInt(student.semester) * 6 : 0, // Mock: 6 courses per semester
        attendancePercentage: 85, // Mock data
        currentGPA: 3.8, // Mock data
        completedAssignments: 18, // Mock data
      },
      recentAnnouncements: [
        {
          id: 1,
          title: 'Mid-Term Exam Scheduled',
          content: 'Mid-term exams will be held next week',
          date: new Date().toISOString(),
        },
      ],
      upcomingSchedule: [
        {
          id: 1,
          subject: 'Data Structures',
          faculty: 'Dr. Smith',
          time: '10:00 AM',
          location: 'Room 101',
          date: new Date().toISOString(),
        },
      ],
    });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching student dashboard', error: err.message });
  }
};

export const getStudentProgress = async (req, res) => {
  try {
    const studentId = req.user.id;
    const student = await Student.findById(studentId).select('-password');
    
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    // Return student progress/academic history
    res.json({
      student: {
        id: student._id,
        fullName: student.fullName,
        department: student.department,
        semester: student.semester,
      },
      academicProgress: {
        currentSemester: student.semester || '1',
        cgpa: 3.8, // Mock data
        creditsCompleted: parseInt(student.semester) * 24 || 0, // 24 credits per semester
        totalCreditsRequired: 144, // Typical 4-year program
      },
      semesterGrades: [
        {
          semester: '1',
          gpa: 3.6,
          subjects: [
            { name: 'Mathematics', grade: 'A', credits: 4 },
            { name: 'Physics', grade: 'A-', credits: 4 },
            { name: 'Chemistry', grade: 'B+', credits: 4 },
            { name: 'English', grade: 'A', credits: 3 },
            { name: 'Programming', grade: 'A', credits: 4 },
          ],
        },
        {
          semester: '2',
          gpa: 3.9,
          subjects: [
            { name: 'Data Structures', grade: 'A', credits: 4 },
            { name: 'Database Systems', grade: 'A', credits: 4 },
            { name: 'Web Development', grade: 'A', credits: 4 },
            { name: 'Software Engineering', grade: 'A-', credits: 3 },
          ],
        },
      ],
      attendance: {
        totalDaysPresent: 85,
        totalDaysAbsent: 10,
        attendancePercentage: 89.5,
        bySubject: [
          { subject: 'Mathematics', attendance: 95 },
          { subject: 'Data Structures', attendance: 92 },
          { subject: 'Database Systems', attendance: 88 },
          { subject: 'Web Development', attendance: 85 },
        ],
      },
    });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching student progress', error: err.message });
  }
};
