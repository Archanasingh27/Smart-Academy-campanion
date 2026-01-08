import { useState } from "react";
import BackButton from "../../components/BackButton";
import { ClipboardEdit, Loader2 } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import axios from "axios";

const FacultyMarksEntry = () => {
  const [subject, setSubject] = useState("");
  const [semester, setSemester] = useState("");
  const [students, setStudents] = useState([
    { studentId: "", name: "", marks: "" }
  ]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  const handleStudentChange = (index, field, value) => {
    const updated = [...students];
    updated[index][field] = value;
    setStudents(updated);
  };

  const addStudentRow = () => {
    setStudents([...students, { studentId: "", name: "", marks: "" }]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccessMessage("");

    const formattedMarks = students
      .filter((s) => s.studentId && s.name && s.marks !== "")
      .map((s) => ({
        studentId: s.studentId,
        name: s.name,
        marks: Number(s.marks)
      }));

    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        "http://localhost:5000/api/faculty/marks/subject",
        {
          subject,
          semester,
          marks: formattedMarks
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setSuccessMessage(response.data.message || "Marks submitted successfully.");
      setStudents([{ studentId: "", name: "", marks: "" }]);
      setSubject("");
      setSemester("");
    } catch (err) {
      setError("Failed to submit marks. Please try again.");
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="p-8">
      <BackButton />
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <ClipboardEdit /> Subject-wise Marks Entry
      </h1>
      {error && <p className="mb-4 text-red-500">{error}</p>}
      {successMessage && <p className="mb-4 text-green-600">{successMessage}</p>}

      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-4 rounded shadow">
        <div className="grid grid-cols-2 gap-4">
          <Input
            type="text"
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />
          <Input
            type="text"
            placeholder="Semester"
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
            required
          />
        </div>

        <table className="w-full text-blue-700 mt-4">
          <thead>
            <tr className="border-b-2 border-blue-100">
              <th className="text-left p-2">Student ID</th>
              <th className="text-left p-2">Name</th>
              <th className="text-left p-2">Marks</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <tr key={index} className="border-b border-blue-50">
                <td className="p-2">
                  <Input
                    type="text"
                    placeholder="e.g., CS2025001"
                    value={student.studentId}
                    onChange={(e) =>
                      handleStudentChange(index, "studentId", e.target.value)
                    }
                    required
                  />
                </td>
                <td className="p-2">
                  <Input
                    type="text"
                    placeholder="Student Name"
                    value={student.name}
                    onChange={(e) =>
                      handleStudentChange(index, "name", e.target.value)
                    }
                    required
                  />
                </td>
                <td className="p-2">
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    placeholder="Marks"
                    value={student.marks}
                    onChange={(e) =>
                      handleStudentChange(index, "marks", e.target.value)
                    }
                    required
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-between items-center mt-4">
          <Button type="button" onClick={addStudentRow}>
            + Add Student
          </Button>
          <Button type="submit" disabled={submitting}>
            {submitting ? <Loader2 className="animate-spin" /> : "Submit Marks"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default FacultyMarksEntry;