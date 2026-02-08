# DSA Sheet Web Application

A full-stack MERN application for tracking Data Structures and Algorithms progress.

## Features
- **Secure Authentication**: User registration and login (JWT).
- **Topic-wise Problems**: Structured list of DSA topics (Arrays, Strings, etc.).
- **Progress Tracking**: Mark problems as completed, saved to your profile.
- **Resource Links**: Direct links to LeetCode, YouTube tutorials, and articles.

## Tech Stack
- **Frontend**: React (Vite), CSS
- **Backend**: Node.js, Express, MongoDB
- **Database**: MongoDB (Mongoose)

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed and running locally

### 1. Clone/Download
Ensure you have the project files in `client` and `server` directories.

### 2. Backend Setup
Navigate to the server directory:
```sh
cd server
npm install
```

Create a `.env` file in the `server` directory (or use default):
```env
MONGO_URI=mongodb://localhost:27017/dsa-sheet-db
JWT_SECRET=your_jwt_secret
PORT=5001
```

Seed the database with initial topics:
```sh
node seed.js
```

Start the server:
```sh
npm run dev
```
The server will run on `http://localhost:5001`.

### 3. Frontend Setup
Navigate to the client directory:
```sh
cd client
npm install
```

Start the React application:
```sh
npm run dev
```
The application will run on `http://localhost:5173` (or similar).
