import { useState, useEffect } from "react";
import BackButton from "../../components/BackButton";
import { BarChart2, TrendingUp, CheckCircle } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import axios from "axios";

const StudentProgress = () => {
  const [progressData, setProgressData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProgressData = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get("http://localhost:5000/api/students/progress", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setProgressData(response.data);
      } catch (err) {
        setError("Failed to fetch progress data.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProgressData();
  }, []);

  if (loading) {
    return <div className="p-8">Loading academic progress...</div>;
  }

  if (error) {
    return <div className="p-8 text-red-500">{error}</div>;
  }

  const cgpaOverSemesters = progressData?.cgpaOverSemesters || [];
  const attendanceOverSemesters = progressData?.attendanceOverSemesters || [];

  return (
    <div className="p-8">
      <BackButton />
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <BarChart2 /> Academic Progress
      </h1>

      {/* CGPA Chart */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
          <TrendingUp size={20} /> CGPA Over Semesters
        </h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={cgpaOverSemesters}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="sem" />
              <YAxis domain={[8, 10]} />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="CGPA"
                stroke="#2563eb"
                strokeWidth={2}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Attendance Section */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
          <CheckCircle size={20} /> Attendance Percentage
        </h2>
        <div className="overflow-x-auto">
          <ul className="text-blue-700 flex gap-6">
            {attendanceOverSemesters.length > 0 ? (
              attendanceOverSemesters.map((d) => (
                <li
                  key={d.id || d.sem}
                  className="flex flex-col items-center p-2 rounded-md hover:bg-blue-50 min-w-[60px]"
                >
                  <span className="font-bold">{d.sem}</span>
                  <span className="text-lg font-semibold">{d.attendance}%</span>
                </li>
              ))
            ) : (
              <li className="text-gray-500">No attendance data available.</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default StudentProgress;