import { useState, useEffect } from "react";
import BackButton from "../../components/BackButton";
import { FileCheck2 } from "lucide-react";
import axios from "axios";

const FacultyReviewDocuments = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get("http://localhost:5000/api/uploads", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setDocuments(response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch student documents.");
        console.error("Document fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDocuments();
  }, []);

  if (loading) {
    return <div className="p-8">Loading documents...</div>;
  }

  if (error) {
    return <div className="p-8 text-red-500">{error}</div>;
  }

  return (
    <div className="p-8">
      <BackButton />
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <FileCheck2 /> Review Student Documents
      </h1>
      <div className="bg-white rounded-lg shadow p-4 overflow-x-auto">
        {documents.length > 0 ? (
          <table className="w-full text-blue-700 min-w-full">
            <thead>
              <tr className="border-b-2 border-blue-100">
                <th className="text-left p-2">Student Name</th>
                <th className="text-left p-2">Document Title</th>
                <th className="text-left p-2">Date Uploaded</th>
                <th className="text-left p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {documents.map((doc) => (
                <tr key={doc._id} className="border-b border-blue-50">
                  <td className="p-2">
                    {doc.uploadedBy?.fullName || "Unknown"}{" "}
                    <span className="text-xs text-blue-400">({doc.uploadedBy?._id})</span>
                  </td>
                  <td className="p-2">{doc.title}</td>
                  <td className="p-2">{new Date(doc.createdAt).toLocaleDateString()}</td>
                  <td className="p-2">
                    <a
                      href={`http://localhost:5000${doc.fileUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-blue-600 hover:underline"
                    >
                      View Document
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-gray-500">No student documents have been uploaded yet.</p>
        )}
      </div>
    </div>
  );
};

export default FacultyReviewDocuments;