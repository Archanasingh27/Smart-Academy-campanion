const rawApiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const API_URL = rawApiBase.replace(/\/+$/, '') + '/api';

// Get token from localStorage
const getToken = () => localStorage.getItem('token');

// Make API requests with token
const apiRequest = async (endpoint, options = {}) => {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'API request failed');
  }

  return data;
};

// Auth APIs
export const authAPI = {
  registerStudent: (email, password, fullName, studentId) =>
    apiRequest('/auth/register-student', {
      method: 'POST',
      body: JSON.stringify({ email, password, fullName, studentId }),
    }),

  registerFaculty: (email, password, fullName, facultyId) =>
    apiRequest('/auth/register-faculty', {
      method: 'POST',
      body: JSON.stringify({ email, password, fullName, facultyId }),
    }),

  loginStudent: (email, password) =>
    apiRequest('/auth/login-student', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  loginFaculty: (email, password) =>
    apiRequest('/auth/login-faculty', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  
  // Password reset endpoints
  forgotPassword: (email) =>
    apiRequest('/auth/forgot', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),

  resetPassword: (token, password) =>
    apiRequest('/auth/reset', {
      method: 'POST',
      body: JSON.stringify({ token, password }),
    }),
};

// Student APIs
export const studentAPI = {
  getAllStudents: () => apiRequest('/students'),

  getStudentById: (id) => apiRequest(`/students/${id}`),

  updateStudent: (id, data) =>
    apiRequest(`/students/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  deleteStudent: (id) =>
    apiRequest(`/students/${id}`, {
      method: 'DELETE',
    }),
};

// Faculty APIs
export const facultyAPI = {
  getAllFaculty: () => apiRequest('/faculty'),

  getFacultyById: (id) => apiRequest(`/faculty/${id}`),

  updateFaculty: (id, data) =>
    apiRequest(`/faculty/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  deleteFaculty: (id) =>
    apiRequest(`/faculty/${id}`, {
      method: 'DELETE',
    }),
};

// Announcement APIs
export const announcementAPI = {
  getAllAnnouncements: () => apiRequest('/announcements'),

  getAnnouncementById: (id) => apiRequest(`/announcements/${id}`),

  createAnnouncement: (data) =>
    apiRequest('/announcements', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  updateAnnouncement: (id, data) =>
    apiRequest(`/announcements/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  deleteAnnouncement: (id) =>
    apiRequest(`/announcements/${id}`, {
      method: 'DELETE',
    }),
};

// Timetable APIs
export const timetableAPI = {
  getAllTimetables: () => apiRequest('/timetable'),

  getTimetableById: (id) => apiRequest(`/timetable/${id}`),

  createTimetable: (data) =>
    apiRequest('/timetable', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  updateTimetable: (id, data) =>
    apiRequest(`/timetable/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  deleteTimetable: (id) =>
    apiRequest(`/timetable/${id}`, {
      method: 'DELETE',
    }),
};
