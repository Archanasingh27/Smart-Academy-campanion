import { useState, useEffect } from "react";
import BackButton from "../../components/BackButton";
import { CalendarDays, Clock, Book, MapPin } from "lucide-react";
import axios from "axios";

const StudentTimetable = () => {
  const [timetable, setTimetable] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTimetable = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get("http://localhost:5000/api/timetable", {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        // Process the flat array into a grouped object
        const groupedByDay = response.data.reduce((acc, slot) => {
          const day = slot.day;
          if (!acc[day]) {
            acc[day] = [];
          }
          acc[day].push(slot);
          return acc;
        }, {});
        setTimetable(groupedByDay);
      } catch (err) {
        setError("Failed to fetch the timetable.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchTimetable();
  }, []);

  if (loading) {
    return <div className="p-8">Loading timetable...</div>;
  }

  if (error) {
    return <div className="p-8 text-red-500">{error}</div>;
  }

  // Define the order of days for consistent rendering
  const daysOrder = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const sortedDays = Object.keys(timetable).sort((a, b) => daysOrder.indexOf(a) - daysOrder.indexOf(b));

  return (
    <div className="p-8">
      <BackButton />
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <CalendarDays /> Student Timetable
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedDays.map((day) => (
          <div key={day} className="bg-white rounded-lg shadow p-4">
            <h2 className="font-semibold text-blue-800 mb-2 border-b-2 border-blue-100 pb-2">{day}</h2>
            <ul className="text-blue-700 space-y-3 mt-3">
              {timetable[day].map((slot) => (
                <li key={slot.id} className="pl-3 border-l-4 border-blue-200">
                  <div className="font-bold flex items-center gap-2"><Book size={16} /> {slot.subject}</div>
                  <div className="text-sm text-blue-600 flex items-center gap-2 mt-1">
                    <Clock size={14} /> {slot.time}
                  </div>
                  <div className="text-sm text-gray-500 flex items-center gap-2">
                    <MapPin size={14} /> Room: {slot.room}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentTimetable;