import { useState, useEffect } from "react";
import { Sidebar } from "../../components/Sidebar";
import {
  CalendarDays,
  BookOpen,
  Upload,
  BarChart2,
  Bell,
  Link as LinkIcon,
  Loader2,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from "recharts";
import axios from "axios";

const quickLinks = [
  { label: "Timetable", icon: CalendarDays, to: "/student/timetable" },
  { label: "Notes & Assignments", icon: BookOpen, to: "/student/notes-assignments" },
  { label: "Upload Documents", icon: Upload, to: "/student/upload-documents" },
  { label: "Progress", icon: BarChart2, to: "/student/progress" },
];

const COLORS = ["#2563eb", "#f87171", "#fbbf24"];

const StudentDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get("http://localhost:5000/api/students/dashboard/student", {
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

  const {
    profile,
    stats,
    recentAnnouncements,
    upcomingSchedule,
  } = dashboardData;

  // Prepare chart data from stats
  const attendancePie = [
    { name: 'Present', value: stats.attendancePercentage },
    { name: 'Absent', value: 100 - stats.attendancePercentage },
  ];

  const progressData = [
    { name: 'Sem 1', CGPA: 3.6 },
    { name: 'Sem 2', CGPA: 3.7 },
    { name: 'Sem 3', CGPA: 3.8 },
    { name: 'Current', CGPA: stats.currentGPA },
  ];

  const assignmentData = [
    { name: 'Completed', value: stats.completedAssignments },
    { name: 'Pending', value: 5 },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <Sidebar role="student" />
      <div className="flex-1 p-4 md:p-8">
        <h1 className="text-3xl font-extrabold mb-2 text-blue-900 flex items-center gap-2">
          <BarChart2 className="text-blue-700" /> Student Dashboard
        </h1>
        <p className="text-blue-700 mb-6 text-lg">
          Welcome back, {profile.fullName}! Here's a snapshot of your academic journey.
        </p>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {/* <StatCard title="Enrolled Courses" value={stats.enrolledCourses} /> */}
          <StatCard title="Attendance" value={`${stats.attendancePercentage}%`} />
          <StatCard title="Current GPA" value={stats.currentGPA} />
          <StatCard title="Completed Assignments" value={stats.completedAssignments} />
        </div>

        {/* Schedule and Announcements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <DashboardCard title="Upcoming Schedule" icon={<CalendarDays className="text-blue-600" />}>
            <ul className="text-blue-700 text-sm space-y-2">
              {upcomingSchedule?.map(item => (
                <li key={item.id} className="border-l-4 border-blue-500 pl-3">
                  <strong>{item.subject}</strong> - {item.time}<br/>
                  <span className="text-xs text-blue-500">{item.faculty} • {item.location}</span>
                </li>
              ))}
            </ul>
          </DashboardCard>
          <DashboardCard title="Recent Announcements" icon={<Bell className="text-blue-600" />}>
            <ul className="text-blue-700 text-sm space-y-2">
              {recentAnnouncements?.map(announcement => (
                <li key={announcement.id} className="border-l-4 border-green-500 pl-3">
                  <strong>{announcement.title}</strong><br/>
                  <span className="text-xs text-blue-500">{announcement.content}</span>
                </li>
              ))}
            </ul>
          </DashboardCard>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <DashboardChart title="Attendance Overview">
            <PieChart>
              <Pie data={attendancePie} cx="50%" cy="50%" innerRadius={40} outerRadius={60} fill="#8884d8" paddingAngle={5} dataKey="value" label={({ name, value }) => `${name} ${value}%`}>
                {attendancePie?.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </DashboardChart>

          {/* <DashboardChart title="Assignment Status">
            <BarChart data={assignmentData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" name="Count">
                {assignmentData?.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </DashboardChart> */}
          
          <DashboardChart title="GPA Trend">
            <LineChart data={progressData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis domain={[3.0, 4.0]} />
              <Tooltip />
              <Line type="monotone" dataKey="CGPA" stroke="#2563eb" strokeWidth={2} activeDot={{ r: 6 }} />
            </LineChart>
          </DashboardChart>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-bold text-blue-800 mb-4 flex items-center gap-2"><LinkIcon /> Quick Links</h2>
          <div className="flex flex-wrap gap-4">
            {quickLinks?.map((link) => (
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

// Reusable components
const StatCard = ({ title, value }) => (
  <div className="bg-white rounded-lg shadow p-4">
    <p className="text-blue-600 text-sm font-semibold">{title}</p>
    <p className="text-3xl font-bold text-blue-900">{value}</p>
  </div>
);

const DashboardCard = ({ title, icon, children }) => (
  <div className="bg-white rounded-xl shadow-lg p-6">
    <div className="flex items-center gap-2 mb-2">
      {icon}
      <span className="font-bold text-blue-900">{title}</span>
    </div>
    {children}
  </div>
);

const DashboardChart = ({ title, children }) => (
  <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center">
    <h2 className="text-lg font-bold text-blue-800 mb-2">{title}</h2>
    <ResponsiveContainer width="100%" height={200}>
      {children}
    </ResponsiveContainer>
  </div>
);

export default StudentDashboard;