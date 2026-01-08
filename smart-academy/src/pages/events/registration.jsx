import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import BackButton from "../../components/BackButton";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { Textarea } from "../../components/ui/textarea";
import { CalendarCheck, Loader2 } from "lucide-react";
import axios from "axios";

const EventRegistration = () => {
  const { eventId } = useParams(); // Get eventId from the URL
  const [event, setEvent] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "", comments: "" });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  // Fetch the event details first
  useEffect(() => {
    const fetchEvent = async () => {
      try {
        if (!eventId) {
          setError("Event ID not provided.");
          setLoading(false);
          return;
        }
        const token = localStorage.getItem("token");
        const response = await axios.get(`http://localhost:5000/api/events/${eventId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setEvent(response.data);
      } catch (err) {
        setError("Could not load the event for registration.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [eventId]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccessMessage("");
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(`http://localhost:5000/api/events/${eventId}/register`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setSuccessMessage(response.data.message);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="p-8">Loading registration form...</div>;
  }

  if (error && !event) {
    return <div className="p-8 text-red-500">{error}</div>;
  }

  return (
    <div className="p-8">
      <BackButton />
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-2xl font-bold mb-2 flex items-center gap-2">
          <CalendarCheck /> Register for: {event?.title}
        </h1>
        <p className="text-gray-600 mb-6">Complete the form below to secure your spot.</p>
        
        {successMessage ? (
          <div className="text-center p-4 bg-green-100 text-green-800 rounded-lg">
            {successMessage}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
              <Input id="name" name="name" type="text" value={formData.name} onChange={handleInputChange} required />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
              <Input id="email" name="email" type="email" value={formData.email} onChange={handleInputChange} required />
            </div>
            <div>
              <label htmlFor="comments" className="block text-sm font-medium text-gray-700">Comments (Optional)</label>
              <Textarea id="comments" name="comments" value={formData.comments} onChange={handleInputChange} />
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <Button type="submit" disabled={submitting} className="w-full">
              {submitting ? <Loader2 className="animate-spin" /> : "Register Now"}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
};

export default EventRegistration;