import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import BackButton from "../../components/BackButton";
import { Calendar, Clock, MapPin, FileText } from "lucide-react";
import axios from "axios";

const EventDetails = () => {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/events/${eventId}`);
        setEvent(res.data);
      } catch (err) {
        console.error("Error loading event", err);
      }
    };
    fetchEvent();
  }, [eventId]);

  if (!event) return <div className="p-8">Loading event...</div>;

  return (
    <div className="p-8">
      <BackButton />
      <div className="bg-white rounded-lg shadow-lg p-6 max-w-4xl mx-auto">

        <h1 className="text-3xl font-bold text-blue-900 mb-3">{event.title}</h1>

        <p className="text-gray-600 mb-4">
          Organized by: <b>{event.createdBy?.name}</b>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 text-center">
          <InfoCard icon={<Calendar />} title="Date" value={event.date} />
          <InfoCard icon={<Clock />} title="Time" value={event.time} />
          <InfoCard icon={<MapPin />} title="Location" value={event.location} />
        </div>

        <h2 className="text-xl font-bold flex items-center gap-2 mb-2">
          <FileText /> Description
        </h2>
        <p className="text-blue-700">{event.description}</p>

        <div className="mt-6">
          <button
            onClick={() => navigate(`/events/${eventId}/register`)}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Register Now
          </button>
        </div>

      </div>
    </div>
  );
};

const InfoCard = ({ icon, title, value }) => (
  <div className="bg-blue-50 p-4 rounded-lg flex flex-col items-center">
    <div className="text-blue-600 mb-2">{icon}</div>
    <p className="text-sm text-gray-500 uppercase">{title}</p>
    <p className="text-lg text-blue-900 font-semibold">{value}</p>
  </div>
);

export default EventDetails;
