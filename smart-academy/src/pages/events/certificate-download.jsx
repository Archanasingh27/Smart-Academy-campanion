import { useState, useEffect } from "react";
import BackButton from "../../components/BackButton";
import { Award, Download } from "lucide-react";
import { Button } from "../../components/ui/button";
import axios from "axios";

const CertificateDownload = () => {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCertificates = async () => {
      try {
        const token = localStorage.getItem("token");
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
        setCertificates(response.data);
      } catch (err) {
        setError("Failed to load certificates.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCertificates();
  }, []);

  if (loading) {
    return <div className="p-8">Loading your certificates...</div>;
  }

  if (error) {
    return <div className="p-8 text-red-500">{error}</div>;
  }

  return (
    <div className="p-8">
      <BackButton />
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Award /> Certificate Download
      </h1>
      <div className="bg-white rounded-lg shadow p-6">
        {certificates.length > 0 ? (
          <div className="space-y-4">
            {certificates.map((cert) => (
              <div key={cert.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 border rounded-lg">
                <div>
                  <h2 className="font-semibold text-blue-800">{cert.title}</h2>
                  <p className="text-sm text-gray-600">
                    For participating in: <span className="font-medium">{cert.event}</span>
                  </p>
                  <p className="text-xs text-gray-400">Issued on: {cert.date}</p>
                </div>
                <a
                  href={`http://localhost:5000${cert.path}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                >
                  <Button className="mt-2 sm:mt-0">
                    <Download size={16} className="mr-2" />
                    Download
                  </Button>
                </a>
              </div>
            ))}
          </div>
        ) : (
          <p>You have no certificates available for download yet.</p>
        )}
      </div>
    </div>
  );
};

export default CertificateDownload;