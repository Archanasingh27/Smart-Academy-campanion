import { useState } from "react";
import axios from "axios";
import BackButton from "../../components/BackButton";
import { ClipboardList } from "lucide-react";

const FacultyAttendance = () => {
  const [subject, setSubject] = useState("");
  const [date, setDate] = useState("");
  const [semester, setSemester] = useState("");
  const [records, setRecords] = useState([
    { studentId: "", name: "", status: "Present" }
  ]);

  const handleRecordChange = (index, field, value) => {
    const updated = [...records];
    updated[index][field] = value;
    setRecords(updated);
  };

  const addRecord = () => {
    setRecords([...records, { studentId: "", name: "", status: "Present" }]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post("http://localhost:5000/api/attendance", {
        subject,
        date,
        semester,
        records
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("Attendance recorded successfully!");
      setSubject("");
      setDate("");
      setSemester("");
      setRecords([{ studentId: "", name: "", status: "Present" }]);
    } catch (err) {
      console.error("Error submitting attendance:", err);
      alert("Failed to record attendance.");
    }
  };

  return (
    <div className="p-8">
      <BackButton />
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <ClipboardList /> Attendance Tracking
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4 bg-gray-50 p-4 rounded shadow">
        <div className="grid grid-cols-3 gap-4">
          <input type="text" placeholder="Subject" value={subject}
            onChange={(e) => setSubject(e.target.value)} className="border p-2 rounded" required />
          <input type="date" value={date}
            onChange={(e) => setDate(e.target.value)} className="border p-2 rounded" required />
          <input type="text" placeholder="Semester" value={semester}
            onChange={(e) => setSemester(e.target.value)} className="border p-2 rounded" required />
        </div>

        {records.map((record, index) => (
          <div key={index} className="grid grid-cols-3 gap-4">
            <input type="text" placeholder="Student ID" value={record.studentId}
              onChange={(e) => handleRecordChange(index, "studentId", e.target.value)} className="border p-2 rounded" required />
            <input type="text" placeholder="Name" value={record.name}
              onChange={(e) => handleRecordChange(index, "name", e.target.value)} className="border p-2 rounded" required />
            <select value={record.status}
              onChange={(e) => handleRecordChange(index, "status", e.target.value)} className="border p-2 rounded">
              <option value="Present">Present</option>
              <option value="Absent">Absent</option>
            </select>
          </div>
        ))}

        <button type="button" onClick={addRecord}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          + Add Student
        </button>

        <button type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
          Submit Attendance
        </button>
      </form>
    </div>
  );
};

export default FacultyAttendance;