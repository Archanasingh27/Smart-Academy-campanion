import { useState, useEffect } from "react";
import { useParams } from "react-router-dom"; // Import useParams
import BackButton from "../../components/BackButton";
import { Calendar, Clock, MapPin, User, FileText } from "lucide-react";
import axios from "axios";

const EventDetails = () => {
  const { eventId } = useParams(); // Get the 'eventId' from the URL
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch the specific event when the component mounts or eventId changes
    const fetchEventDetails = async () => {
      if (!eventId) return;
      try {
        setLoading(true);
        const response = await axios.get(`http://localhost:5000/api/events/${eventId}`);
        setEvent(response.data);
      } catch (err) {
        setError("Could not find the requested event.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchEventDetails();
  }, [eventId]); // Re-run the effect if the eventId changes

  if (loading) {
    return <div className="p-8">Loading event details...</div>;
  }

  if (error) {
    return <div className="p-8 text-red-500">{error}</div>;
  }

  if (!event) {
    return null; // Or a "No event data" message
  }

  return (
    <div className="p-8">
      <BackButton />
      <div className="bg-white rounded-lg shadow-lg p-6 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-900 mb-2">{event.title}</h1>
        <p className="text-lg text-gray-600 mb-6">
          Organized by: <span className="font-semibold">{event.organizer}</span>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 text-center">
          <InfoCard icon={<Calendar size={24} />} title="Date" value={event.date} />
          <InfoCard icon={<Clock size={24} />} title="Time" value={event.time} />
          <InfoCard icon={<MapPin size={24} />} title="Location" value={event.location} />
        </div>
        
        <div>
          <h2 className="text-xl font-semibold text-blue-800 mb-2 flex items-center gap-2">
            <FileText /> Description
          </h2>
          <p className="text-blue-700 leading-relaxed">{event.description}</p>
        </div>
      </div>
    </div>
  );
};

// A small helper component for displaying info cards
const InfoCard = ({ icon, title, value }) => (
  <div className="bg-blue-50 p-4 rounded-lg flex flex-col items-center justify-center">
    <div className="text-blue-600 mb-2">{icon}</div>
    <h3 className="text-sm font-bold text-gray-500 uppercase">{title}</h3>
    <p className="text-lg font-semibold text-blue-900">{value}</p>
  </div>
);

export default EventDetails;