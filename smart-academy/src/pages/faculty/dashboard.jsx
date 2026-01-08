import { useState, useEffect } from "react";
import { Sidebar } from "../../components/Sidebar";
import {
  FileText,
  CalendarCheck2,
  ClipboardList,
  Users,
  BarChart2,
  Bell,
  BookOpen,
  Loader2,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import axios from "axios";

const quickLinks = [
  { label: "Upload Notes", icon: FileText, to: "/faculty/upload-notes" },
  { label: "Manage Timetables", icon: CalendarCheck2, to: "/faculty/manage-timetables" },
  { label: "Attendance", icon: ClipboardList, to: "/faculty/attendance" },
  { label: "Marks Entry", icon: BarChart2, to: "/faculty/marks-entry" },
  { label: "Review Documents", icon: BookOpen, to: "/faculty/review-documents" },
];

const COLORS = ["#2563eb", "#f87171", "#fbbf24"];

const FacultyDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get("http://localhost:5000/api/faculty/dashboard/faculty", {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        setDashboardData(response.data);
      } catch (err) {
        setError("Failed to load dashboard data.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="animate-spin text-blue-700" size={48} />
      </div>
    );
  }

  if (error) {
    return <div className="p-8 text-red-500">{error}</div>;
  }

  // Destructure data for easier access in JSX
  const { 
    recentUploads = [], 
    upcomingTimetable = [], 
    attendanceStats = [], 
    performance = [], 
    marksDistribution = [], 
    notifications = [] 
  } = dashboardData || {};

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <Sidebar role="faculty" />
      <div className="flex-1 p-4 md:p-8">
        <h1 className="text-3xl font-extrabold mb-2 text-blue-900 flex items-center gap-2">
          <BarChart2 className="text-blue-700" /> Faculty Dashboard
        </h1>
        <p className="text-blue-700 mb-6 text-lg">
          Empowering you to manage academics and students efficiently.
        </p>

        {/* Dynamic Data Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <DashboardCard title="Recent Uploads" icon={<FileText className="text-blue-600" />}>
            <ul className="text-blue-700 text-sm space-y-1">
              {recentUploads.map(upload => <li key={upload.id}>{upload.file}</li>)}
            </ul>
          </DashboardCard>

          <DashboardCard title="Today's Timetable" icon={<CalendarCheck2 className="text-blue-600" />}>
            <ul className="text-blue-700 text-sm space-y-1">
              {upcomingTimetable.map(item => <li key={item.id}>{item.time} - {item.class}</li>)}
            </ul>
          </DashboardCard>
          
          <DashboardCard title="Performance Analytics" icon={<BarChart2 className="text-blue-600" />}>
            <div className="h-32">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performance.marksData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" fontSize={10} />
                  <YAxis domain={[60, 100]} />
                  <Tooltip />
                  <Bar dataKey="marks" fill="#2563eb" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="text-blue-700 text-sm mt-2">
              <div>Average Marks: <span className="font-bold text-blue-900">{performance.averageMarks}</span></div>
              <div>Top Performer: <span className="font-bold text-blue-900">{performance.topPerformer}</span></div>
            </div>
          </DashboardCard>

          <DashboardCard title="Attendance Overview" icon={<ClipboardList className="text-blue-600" />}>
            <div className="h-32">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={attendanceStats} cx="50%" cy="50%" innerRadius={40} outerRadius={60} fill="#8884d8" paddingAngle={5} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                    {attendanceStats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </DashboardCard>
        </div>
        
        {/* Dynamic Charts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <DashboardChart title="Marks Distribution">
            <BarChart data={marksDistribution}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="range" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" name="Students">
                {marksDistribution.map((entry, index) => (
                  <Cell key={`cell-dist-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </DashboardChart>
          
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-lg font-bold text-blue-800 mb-2 flex items-center gap-2"><Bell /> Notifications</h2>
            <ul className="text-blue-700 space-y-2">
              {notifications.map((n) => (
                <li key={n.id} className="flex items-center gap-2 text-sm p-1 border-b border-blue-50 last:border-0">
                  <Bell className="text-blue-400" size={16} /> {n.text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Quick Links (Static) */}
        <div>
          <h2 className="text-xl font-bold text-blue-800 mb-2 flex items-center gap-2">
            <Users className="text-blue-600" /> Quick Links
          </h2>
          <div className="flex flex-wrap gap-4">
            {quickLinks.map((link) => (
              <a key={link.to} href={link.to} className="flex items-center gap-2 bg-blue-100 hover:bg-blue-200 text-blue-900 px-4 py-2 rounded-lg font-semibold shadow transition">
                <link.icon size={18} /> {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Reusable card component (no changes needed)
const DashboardCard = ({ title, icon, children }) => (
  <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col gap-2">
    <div className="flex items-center gap-2 mb-2">
      {icon}
      <span className="font-bold text-blue-900">{title}</span>
    </div>
    {children}
  </div>
);

// Reusable chart wrapper (no changes needed)
const DashboardChart = ({ title, children }) => (
  <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center">
    <h2 className="text-lg font-bold text-blue-800 mb-2">{title}</h2>
    <ResponsiveContainer width="100%" height={180}>
      {children}
    </ResponsiveContainer>
  </div>
);

export default FacultyDashboard;