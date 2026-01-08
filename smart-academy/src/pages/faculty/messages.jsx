import BackButton from "../../components/BackButton";
import { MessageCircle, Loader2 } from "lucide-react";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { useState, useEffect, useRef } from "react";
import axios from "axios";

const FacultyMessages = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef(null);

  // Function to scroll to the bottom of the messages container
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Fetch initial messages
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get("http://localhost:5000/api/messages", {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        setMessages(response.data);
      } catch (err) {
        setError("Failed to load messages.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMessages();
  }, []);

  // Scroll to bottom whenever messages array changes
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (input.trim() === "") return;

    const optimisticMessage = { from: "Faculty", content: input, time: "Sending..." };
    setMessages([...messages, optimisticMessage]);
    setInput("");
    setIsSending(true);

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post("http://localhost:5000/api/messages", {
        from: "Faculty",
        content: input,
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      // Replace the optimistic message with the real one from the server
      setMessages(prevMessages => 
        prevMessages.map(msg => msg === optimisticMessage ? response.data : msg)
      );
    } catch (err) {
      console.error("Failed to send message:", err);
      // Optionally remove the failed optimistic message or show an error
      setMessages(prevMessages => prevMessages.filter(msg => msg !== optimisticMessage));
      alert("Failed to send message. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <BackButton />
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <MessageCircle /> Messages
      </h1>
      <div className="bg-white rounded-lg shadow p-4 mb-4 h-96 overflow-y-auto flex flex-col gap-2">
        {loading && <p>Loading messages...</p>}
        {error && <p className="text-red-500">{error}</p>}
        {!loading && !error && messages.map((msg, i) => (
          <div key={msg.id || i} className={`flex ${msg.from === "Faculty" ? "justify-end" : "justify-start"}`}>
            <div className={`rounded-lg px-3 py-2 max-w-sm ${msg.from === "Faculty" ? "bg-blue-100 text-blue-900" : "bg-gray-100 text-gray-800"}`}>
              <div className="text-xs font-semibold">{msg.from}</div>
              <div>{msg.content}</div>
              <div className="text-xs text-gray-400 text-right">{msg.time}</div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <form className="flex gap-2" onSubmit={handleSend}>
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          disabled={isSending}
        />
        <Button type="submit" disabled={isSending || !input.trim()}>
          {isSending ? <Loader2 className="animate-spin" /> : "Send"}
        </Button>
      </form>
    </div>
  );
};

export default FacultyMessages;