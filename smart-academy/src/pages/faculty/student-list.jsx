import { useState, useEffect } from "react";
import BackButton from "../../components/BackButton";
import { Users } from "lucide-react";
import axios from "axios";

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/students");
        setStudents(response.data);
      } catch (err) {
        setError("Failed to fetch student data.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  if (loading) {
    return <div className="p-8">Loading student list...</div>;
  }

  if (error) {
    return <div className="p-8 text-red-500">{error}</div>;
  }

  return (
    <div className="p-8">
      <BackButton />
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Users /> Student List
      </h1>
      <div className="bg-white rounded-lg shadow p-4 overflow-x-auto">
        <table className="w-full text-blue-700 min-w-full">
          <thead>
            <tr className="border-b-2 border-blue-100">
              <th className="text-left p-2">Name</th>
              <th className="text-left p-2">ID</th>
              <th className="text-left p-2">Email</th>
              <th className="text-left p-2">Attendance</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id} className="border-b border-blue-50">
                <td className="p-2">{student.name}</td>
                <td className="p-2">{student.id}</td>
                <td className="p-2">{student.email}</td>
                <td className="p-2 font-medium">{student.attendance}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentList;