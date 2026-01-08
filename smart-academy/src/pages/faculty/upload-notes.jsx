import { Sidebar } from "../../components/Sidebar";
import BackButton from "../../components/BackButton";
import { Upload, FileText, Loader2, ClipboardPlus } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { useState, useEffect } from "react";
import axios from "axios";

const FacultyUploadNotes = () => {
  const [notes, setNotes] = useState([]);
  const [assignments, setAssignments] = useState([]);

  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [assignmentFile, setAssignmentFile] = useState(null);
  const [assignmentTitle, setAssignmentTitle] = useState("");
  const [assignmentDescription, setAssignmentDescription] = useState("");
  const [assignmentStartDate, setAssignmentStartDate] = useState("");
  const [assignmentEndDate, setAssignmentEndDate] = useState("");

  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);

        const notesRes = await axios.get("http://localhost:5000/api/notes", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const assignmentsRes = await axios.get(
          "http://localhost:5000/api/assignments",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setNotes(notesRes.data);
        setAssignments(assignmentsRes.data);
      } catch (err) {
        console.error("Failed fetching data:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [token]);

  // ---------------- NOTES UPLOAD ----------------
  const handleNotesUpload = async (e) => {
    e.preventDefault();
    if (!file || !title) return;

    const formData = new FormData();
    formData.append("title", title);
    
    formData.append("noteFile", file);

    setIsUploading(true);

    try {
      const response = await axios.post("http://localhost:5000/api/notes/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      setNotes([...notes, response.data.note]);
      setTitle("");
      setFile(null);
      e.target.reset();
    } catch (err) {
      console.error("Upload failed", err);
    } finally {
      setIsUploading(false);
    }


  };

  // ---------------- ASSIGNMENT UPLOAD ----------------
  const handleAssignmentUpload = async (e) => {
    e.preventDefault();
    if (!assignmentFile || !assignmentTitle) return;

    const formData = new FormData();
    formData.append("title", assignmentTitle);
    formData.append("description", assignmentDescription);
    formData.append("startDate", assignmentStartDate);
    formData.append("endDate", assignmentEndDate);
    formData.append("assignmentFile", assignmentFile);

    setIsUploading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/assignments/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setAssignments([...assignments, response.data]);

      setAssignmentTitle("");
      setAssignmentDescription("");
      setAssignmentStartDate("");
      setAssignmentEndDate("");
      setAssignmentFile(null);
      e.target.reset();
    } catch (err) {
      console.error("Assignment upload failed", err);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <Sidebar role="faculty" />
      <div className="flex-1 p-8">
        <BackButton />

        {/* NOTES UPLOAD */}
        <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Upload /> Upload Notes
        </h1>

        <form className="flex flex-col gap-3 mb-6" onSubmit={handleNotesUpload}>
          <Input
            type="text"
            placeholder="Note Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />


          <Input
            type="file"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            required
          />

          <Button type="submit" disabled={!file || !title || isUploading}>
            {isUploading ? <Loader2 className="animate-spin" /> : "Upload Note"}
          </Button>
        </form>

        {/* Notes List */}
        <div className="bg-white rounded-lg shadow p-4 mb-10">
          <h2 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
            <FileText /> Uploaded Notes
          </h2>

          {isLoading ? (
            <p>Loading notes...</p>
          ) : (
            <ul className="text-blue-700 space-y-1">
              {/* Ensure notes is an array and then map over it */}
              {notes && notes.map((note) => (
                // Add a conditional check for 'note' to ensure it's not undefined or null
                note ? (
                  <li key={note._id} className="flex justify-between p-2 hover:bg-blue-50 rounded">
                    <p>{note.title}</p>
                  </li>
                ) : null // Render nothing or a placeholder if note is undefined
              ))}
            </ul>
          )}
        </div>

        {/* ASSIGNMENT UPLOAD */}
        <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <ClipboardPlus /> Create & Upload Assignment
        </h1>

        <form className="flex flex-col gap-3 mb-6" onSubmit={handleAssignmentUpload}>
          <Input
            type="text"
            placeholder="Assignment Title"
            value={assignmentTitle}
            onChange={(e) => setAssignmentTitle(e.target.value)}
            required
          />

          <Input
            type="text"
            placeholder="Short Description"
            value={assignmentDescription}
            onChange={(e) => setAssignmentDescription(e.target.value)}
          />

          <Input
            type="date"
            value={assignmentStartDate}
            onChange={(e) => setAssignmentStartDate(e.target.value)}
            required
          />

          <Input
            type="date"
            value={assignmentEndDate}
            onChange={(e) => setAssignmentEndDate(e.target.value)}
            required
          />

          <Input
            type="file"
            onChange={(e) => setAssignmentFile(e.target.files?.[0] || null)}
            required
          />

          <Button type="submit" disabled={!assignmentFile || !assignmentTitle || isUploading}>
            {isUploading ? <Loader2 className="animate-spin" /> : "Upload Assignment"}
          </Button>
        </form>

        {/* Assignment List */}
        <div className="bg-white rounded-lg shadow p-4">
          <h2 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
            <ClipboardPlus /> Uploaded Assignments
          </h2>

          {isLoading ? (
            <p>Loading assignments...</p>
          ) : (
            <ul className="text-blue-700 space-y-2">
              {assignments.map((item) => (
                <li key={item._id} className="p-2 hover:bg-blue-50 rounded">
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-sm text-blue-500">{item.description}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default FacultyUploadNotes;
