import { useState, useEffect } from "react";
import BackButton from "../../components/BackButton";
import { CalendarDays } from "lucide-react";
import axios from "axios";

const FacultyManageTimetables = () => {
  const [timetable, setTimetable] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    day: '',
    startTime: '',
    endTime: '',
    subject: '',
    courseCode: '',
    classroom: '',
    semester: '',
    department: ''
  });

  useEffect(() => {
    const fetchTimetable = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get("http://localhost:5000/api/timetable", {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        setTimetable(response.data);
      } catch (err) {
        setError("Failed to fetch the timetable.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTimetable();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post("http://localhost:5000/api/timetable", formData, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      setTimetable([...timetable, response.data.timetable]);
      setShowForm(false);
      setFormData({
        day: '',
        startTime: '',
        endTime: '',
        subject: '',
        courseCode: '',
        classroom: '',
        semester: '',
        department: ''
      });
    } catch (err) {
      console.error("Error creating timetable:", err);
      alert("Failed to create timetable.");
    }
  };

  if (loading) return <div className="p-8">Loading timetable...</div>;
  if (error) return <div className="p-8 text-red-500">{error}</div>;

  return (
    <div className="p-8">
      <BackButton />
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <CalendarDays /> Manage Timetables
      </h1>

      <div className="bg-white rounded-lg shadow p-4 overflow-x-auto">
        <table className="w-full text-blue-700 min-w-full">
          <thead>
            <tr className="border-b-2 border-blue-100">
              <th className="text-left p-2">Class</th>
              <th className="text-left p-2">Day</th>
              <th className="text-left p-2">Time</th>
              <th className="text-left p-2">Subject</th>
            </tr>
          </thead>
          <tbody>
            {timetable.map((row) => (
              <tr key={row._id} className="border-b border-blue-50">
                <td className="p-2">{row.classroom}</td>
                <td className="p-2">{row.day}</td>
                <td className="p-2">{row.startTime} - {row.endTime}</td>
                <td className="p-2 font-semibold">{row.subject}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button
        onClick={() => setShowForm(!showForm)}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        {showForm ? 'Cancel' : 'Add Timetable Entry'}
      </button>

      {showForm && (
        <form onSubmit={handleSubmit} className="mt-4 grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded shadow">
          {Object.keys(formData).map((field) => (
            <input
              key={field}
              type="text"
              placeholder={field}
              value={formData[field]}
              onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
              className="border p-2 rounded"
              required
            />
          ))}
          <button type="submit" className="col-span-2 bg-green-600 text-white py-2 rounded hover:bg-green-700">
            Submit Timetable
          </button>
        </form>
      )}
    </div>
  );
};

export default FacultyManageTimetables;