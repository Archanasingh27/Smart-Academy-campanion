import { useState, useEffect } from "react";
import BackButton from "../../components/BackButton";
import { BookOpen, FileText, Download } from "lucide-react";
import axios from "axios";

const StudentNotesAssignments = () => {
  const [notes, setNotes] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [files, setFiles] = useState({});

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchAcademicData = async () => {
      try {
        const notesRes = await axios.get(
          "http://localhost:5000/api/notes",
          { headers: { Authorization: `Bearer ${token}` } }
        );

        const assignmentsRes = await axios.get(
          "http://localhost:5000/api/assignments",
          { headers: { Authorization: `Bearer ${token}` } }
        );

        setNotes(notesRes.data);
        setAssignments(assignmentsRes.data);

      } catch (err) {
        setError("Failed to fetch notes and assignments.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAcademicData();
  }, [token]);

  // ================================
  // HANDLE FILE INPUT
  // ================================
  const handleFileChange = (e, index) => {
    setFiles((prev) => ({ ...prev, [index]: e.target.files[0] }));
  };

  // ================================
  // SUBMIT ASSIGNMENT
  // ================================
  const handleSubmitAssignment = async (assignment, index) => {
    if (!files[index]) {
      alert("Please upload a file before submitting.");
      return;
    }

    const formData = new FormData();
    formData.append("file", files[index]);
    formData.append("assignmentId", assignment._id);

    try {
      await axios.post(
        `http://localhost:5000/api/submissions/submit/${assignment._id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Assignment submitted successfully!");

      // Update UI
      const updated = [...assignments];
      updated[index].status = "Submitted";
      setAssignments(updated);

    } catch (err) {
      console.error(err);
      alert("Failed to submit assignment");
    }
  };

  if (loading) return <div className="p-8">Loading...</div>;
  if (error) return <div className="p-8 text-red-500">{error}</div>;

  return (
    <div className="p-8">
      <BackButton />

      <h1 className="text-2xl font-bold mb-4">Notes & Assignments</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* ==========================
            NOTES SECTION
        ========================== */}
        <div className="bg-white rounded-lg shadow p-4">
          <h2 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
            <BookOpen /> Notes
          </h2>

          {notes.length > 0 ? (
            <ul className="text-blue-700 space-y-2">
              {notes.map((note) => (
                <li
                  key={note._id}
                  className="flex justify-between items-center p-2 rounded hover:bg-blue-50"
                >
                  <div className="flex items-center gap-2">
                    <FileText className="text-blue-400" size={18} />
                    <div>
                      <p className="font-semibold">{note.title}</p>
                    </div>
                  </div>

                  <a
                    href={`http://localhost:5000${note.fileUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1 hover:bg-blue-200 rounded-full"
                  >
                    <Download className="text-blue-600" size={16} />
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">No notes available.</p>
          )}
        </div>

        {/* ==========================
            ASSIGNMENTS SECTION
        ========================== */}
        <div className="bg-white rounded-lg shadow p-4">
          <h2 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
            <FileText /> Assignments
          </h2>

          {assignments.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-blue-700 min-w-full">
                <thead>
                  <tr className="border-b-2 border-blue-100">
                    <th className="p-2 text-left">Title</th>
                    <th className="p-2 text-left">Due Date</th>
                    <th className="p-2 text-left">Status</th>
                    <th className="p-2 text-left">Upload</th>
                    <th className="p-2 text-left">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {assignments.map((a, index) => (
                    <tr key={a._id} className="border-b border-blue-50">
                      <td className="p-2">{a.title}</td>
                      <td className="p-2">
                        {new Date(a.endDate).toLocaleDateString()}
                      </td>

                      <td className="p-2">
                        <span
                          className={`font-semibold ${
                            a.status === "Submitted"
                              ? "text-green-600"
                              : "text-yellow-600"
                          }`}
                        >
                          {a.status || "Pending"}
                        </span>
                      </td>

                      <td className="p-2">
                        <input
                          type="file"
                          onChange={(e) => handleFileChange(e, index)}
                          disabled={a.status === "Submitted"}
                        />
                      </td>

                      <td className="p-2">
                        <button
                          onClick={() => handleSubmitAssignment(a, index)}
                          disabled={a.status === "Submitted"}
                          className={`px-3 py-1 rounded text-white ${
                            a.status === "Submitted"
                              ? "bg-gray-400 cursor-not-allowed"
                              : "bg-blue-600 hover:bg-blue-700"
                          }`}
                        >
                          {a.status === "Submitted" ? "Done" : "Submit"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-500">No assignments available.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentNotesAssignments;
