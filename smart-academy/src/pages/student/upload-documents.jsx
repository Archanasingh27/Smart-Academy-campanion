import { useState, useEffect } from "react";
import BackButton from "../../components/BackButton";
import { Upload, File, Loader2 } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import axios from "axios";

const StudentUploadDocuments = () => {
  const [docs, setDocs] = useState([]);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch initial documents
  useEffect(() => {
    const fetchDocs = async () => {
      try {
        const token = localStorage.getItem('token');
        const storedUser = JSON.parse(localStorage.getItem('user') || 'null');
        const studentId = storedUser?.id || storedUser?._id;
        if (!studentId) {
          setError('No user information available. Please log in.');
          setLoading(false);
          return;
        }
        const response = await axios.get(`http://localhost:5000/api/uploads/student/${studentId}`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        setDocs(response.data);
      } catch (err) {
        setError("Failed to fetch documents.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDocs();
  }, []);

  const handleFileChange = (e) => {
    setFile(e.target.files?.[0] || null);
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append("studentFile", file); // 'studentFile' must match backend field name

    setUploading(true);
    setError(null);

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post("http://localhost:5000/api/uploads", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          'Authorization': `Bearer ${token}`
        },
      });
      setDocs([...docs, response.data]); // Add new doc to the list
      setFile(null);
      e.target.reset(); // Reset the form to clear the file input
    } catch (err) {
      setError("File upload failed. Please try again.");
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="p-8">
      <BackButton />
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Upload /> Upload Documents
      </h1>
      <form className="flex flex-col md:flex-row gap-2 mb-6" onSubmit={handleUpload}>
        <Input
          type="file"
          onChange={handleFileChange}
          className="w-full md:w-auto file:text-blue-700 file:font-semibold"
          required
        />
        <Button type="submit" disabled={!file || uploading}>
          {uploading ? <Loader2 className="animate-spin" /> : "Upload"}
        </Button>
      </form>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      <div className="bg-white rounded-lg shadow p-4">
        <h2 className="font-semibold text-blue-800 mb-2">Uploaded Documents</h2>
        {loading ? (
          <p>Loading documents...</p>
        ) : (
          <ul className="text-blue-700 space-y-1">
            {docs.map((doc) => (
              <li key={doc.id} className="flex justify-between items-center p-2 rounded hover:bg-blue-50">
                <div className="flex items-center gap-2">
                  <File size={16} />
                  <a 
                    href={`http://localhost:5000${doc.path}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    {doc.name}
                  </a>
                </div>
                <span className="text-xs text-blue-400">{doc.uploaded}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default StudentUploadDocuments;