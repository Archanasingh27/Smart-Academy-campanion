import { useState, useEffect } from "react";
import BackButton from "../../components/BackButton";
import { Bell } from "lucide-react";
import axios from "axios";

const FacultyNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get("http://localhost:5000/api/announcements", {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        setNotifications(response.data);
      } catch (err) {
        setError("Failed to fetch notifications.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, []);

  return (
    <div className="p-8">
      <BackButton />
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Bell /> Notifications
      </h1>
      <div className="bg-white rounded-lg shadow p-4">
        {loading ? (
          <p>Loading notifications...</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : (
          <ul className="text-blue-700 space-y-3">
            {notifications.length > 0 ? (
              notifications.map((n) => (
                <li key={n.id} className="flex items-start gap-3 p-2 border-b border-blue-50 last:border-b-0">
                  <Bell className="text-blue-500 mt-1 flex-shrink-0" size={18} />
                  <span>{n.text}</span>
                </li>
              ))
            ) : (
              <p>You have no new notifications.</p>
            )}
          </ul>
        )}
      </div>
    </div>
  );
};

export default FacultyNotifications;