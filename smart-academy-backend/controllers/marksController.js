import Marks from '../models/faculty/Marks.js';

export const submitSubjectMarks = async (req, res) => {
  try {
    const { subject, semester, marks } = req.body;

    if (!subject || !semester || !Array.isArray(marks)) {
      return res.status(400).json({ message: 'Invalid input' });
    }

    const saved = await Promise.all(
      marks.map(async ({ studentId, name, marks: score }) => {
        const entry = new Marks({
          studentId,
          name,
          subject,
          marks: score,
          semester
        });
        return await entry.save();
      })
    );

    res.status(201).json({ message: 'Marks submitted successfully', saved });
  } catch (error) {
    console.error('Error submitting marks:', error);
    res.status(500).json({ message: 'Failed to submit marks' });
  }
};