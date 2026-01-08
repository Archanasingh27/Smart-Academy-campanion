import { useState, useEffect } from "react";
import BackButton from "../../components/BackButton";
import { CalendarDays } from "lucide-react";
import axios from "axios";

const EventCalendar = () => {
  const [monthInfo, setMonthInfo] = useState({
    name: "",
    days: 0,
    month: null,
    year: null,
  });
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCalendarData = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get("http://localhost:5000/api/events", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = response.data || {};
        setMonthInfo(data.monthInfo || { name: "", days: 0, month: null, year: null });
        setEvents(data.events || []);
      } catch (err) {
        setError("Failed to load calendar data.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCalendarData();
  }, []);

  const getEventForDay = (day) => {
    if (!monthInfo?.year || !monthInfo?.month) return null;
    const dateStr = `${monthInfo.year}-${String(monthInfo.month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return events.find((event) => event.date === dateStr);
  };

  if (loading) {
    return <div className="p-8">Loading calendar...</div>;
  }

  if (error) {
    return <div className="p-8 text-red-500">{error}</div>;
  }

  return (
    <div className="p-8">
      <BackButton />
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <CalendarDays /> Event Calendar
      </h1>
      <div className="bg-white rounded-lg shadow p-6">
        {monthInfo?.name && (
          <h2 className="text-xl font-semibold text-blue-800 mb-4 text-center">
            {monthInfo.name}
          </h2>
        )}

        {monthInfo?.days > 0 ? (
          <div className="grid grid-cols-7 gap-2 text-center">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div key={day} className="font-bold text-gray-500">
                {day}
              </div>
            ))}
            {Array.from({ length: monthInfo.days }, (_, i) => {
              const day = i + 1;
              const event = getEventForDay(day);
              return (
                <div
                  key={day}
                  className={`rounded-lg p-2 border h-24 flex flex-col ${
                    event ? "bg-blue-100 border-blue-400" : "bg-gray-50 border-gray-200"
                  }`}
                >
                  <div className="font-bold">{day}</div>
                  {event && (
                    <div className="text-xs text-blue-700 mt-1 overflow-hidden">
                      {event.title}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center text-gray-500">No calendar data available.</div>
        )}

        <div className="mt-6 pt-4 border-t">
          <h3 className="font-semibold text-blue-800 mb-2">Upcoming Events List</h3>
          {events.length > 0 ? (
            <ul className="text-blue-700 space-y-1">
              {events.map((event) => (
                <li key={event.id}>
                  <span className="font-bold">{event.date}:</span> {event.title}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-500">No events scheduled.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventCalendar;