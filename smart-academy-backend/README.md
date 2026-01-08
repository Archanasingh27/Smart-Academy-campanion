# Smart Academy Backend (MERN Stack)

## Project Overview
This is the backend API for the Smart Academy portal, built with Express.js and MongoDB.

## Features
- User Authentication (Students & Faculty)
- Student Management
- Faculty Management
- Announcements
- Timetable Management
- JWT-based Authorization

## Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account or local MongoDB instance
- npm or yarn

## Installation

1. Clone the repository and navigate to the server directory:
```bash
cd smart-academy-backend
npm install
```

2. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

3. Update the `.env` file with your MongoDB URI and JWT Secret:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/smart-academy
JWT_SECRET=your_secret_key
```

## Running the Server

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Students
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get student by ID
- `PUT /api/students/:id` - Update student profile
- `DELETE /api/students/:id` - Delete student

### Faculty
- `GET /api/faculty` - Get all faculty
- `GET /api/faculty/:id` - Get faculty by ID
- `PUT /api/faculty/:id` - Update faculty profile
- `DELETE /api/faculty/:id` - Delete faculty

### Announcements
- `GET /api/announcements` - Get all announcements
- `POST /api/announcements` - Create announcement (Faculty only)
- `PUT /api/announcements/:id` - Update announcement
- `DELETE /api/announcements/:id` - Delete announcement

### Timetable
- `GET /api/timetable` - Get timetable
- `POST /api/timetable` - Create timetable (Faculty only)
- `PUT /api/timetable/:id` - Update timetable
- `DELETE /api/timetable/:id` - Delete timetable

## Project Structure
```
smart-academy-backend/
├── models/           # Mongoose schemas
├── routes/           # API routes
├── controllers/      # Route controllers
├── middleware/       # Custom middleware
├── utils/           # Utility functions
├── server.js        # Main server file
├── .env.example     # Environment variables template
└── package.json     # Project dependencies
```

## Technologies Used
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing
- **Nodemon** - Development tool

## Notes
- Make sure MongoDB is running before starting the server
- Update `.env` file with your actual MongoDB URI and JWT secret
- All API endpoints require proper authentication headers (except login/register)
