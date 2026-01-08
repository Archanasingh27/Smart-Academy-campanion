import { useState, useEffect } from "react";
import BackButton from "../../components/BackButton";
import { BarChart2 } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import axios from "axios";

const FacultyAnalytics = () => {
  const [marksData, setMarksData] = useState([]);
  const [attendanceStats, setAttendanceStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        const marksResponse = await axios.get("http://localhost:5000/api/faculty/marks", {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const attendanceResponse = await axios.get(
          "http://localhost:5000/api/faculty/attendance",
          {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          }
        );
        setMarksData(marksResponse.data);
        setAttendanceStats(attendanceResponse.data);
      } catch (err) {
        setError("Failed to fetch data");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="p-8">Loading...</div>;
  }

  if (error) {
    return <div className="p-8 text-red-500">{error}</div>;
  }

  return (
    <div className="p-8">
      <BackButton />
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <BarChart2 /> Analytics
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="font-semibold text-blue-800 mb-2">Student Marks</h2>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={marksData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[70, 100]} />
                <Tooltip />
                <Bar dataKey="marks" fill="#2563eb" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="font-semibold text-blue-800 mb-2">
            Attendance Overview
          </h2>
          <ul className="text-blue-700 space-y-2">
            {attendanceStats.map((stat, i) => (
              <li key={i} className="flex justify-between">
                <span>{stat.name}</span>
                <span className="font-bold">{stat.value}%</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default FacultyAnalytics;