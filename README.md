# GENAI Project

## Overview
The GENAI project is a full-stack application that consists of two main components:
- **Backend**: A Node.js server with Express for handling API requests and MongoDB for database management.
- **Frontend**: A React-based user interface built with Vite for fast development and modern features.

---

## Features

### Backend Features
- **Authentication**:
  - User registration and login.
  - JWT-based authentication.
  - Middleware for protecting routes.
- **Interview Management**:
  - APIs for creating, updating, and deleting interview reports.
  - MongoDB models for structured data storage.
- **AI Integration**:
  - AI-powered services for generating interview insights.

### Frontend Features
- **Authentication Pages**:
  - Login and registration forms with validation.
  - Context-based authentication state management.
- **Interview Pages**:
  - Home page for viewing interviews.
  - Detailed interview page for managing reports.
- **Reusable Components**:
  - Protected routes for authenticated access.
  - Custom hooks for managing state and API calls.
- **Styling**:
  - SCSS for modular and maintainable styles.

---

## Folder Structure

### Backend
```
Backend/
├── src/
│   ├── config/          # Database configuration
│   ├── controllers/     # API controllers
│   ├── middlewares/     # Middleware functions
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   └── services/        # Business logic services
├── package.json         # Backend dependencies
└── server.js            # Entry point for the server
```

### Frontend
```
Frontend/
├── src/
│   ├── features/        # Feature-based structure
│   ├── style/           # Global SCSS styles
│   ├── App.jsx          # Main app component
│   └── main.jsx         # Entry point for the app
├── public/              # Static assets
├── package.json         # Frontend dependencies
└── vite.config.js       # Vite configuration
```

---

## How to Run

### Prerequisites
- Node.js installed on your system.
- MongoDB instance running.

### Steps
1. **Clone the Repository**:
   ```bash
   git clone <repository-url>
   ```

2. **Set Up Backend**:
   ```bash
   cd Backend
   npm install
   ```
   - Create a `.env` file in the `Backend` folder with the following:
     ```env
     MONGO_URI=<your-mongodb-uri>
     JWT_SECRET=<your-jwt-secret>
     ```
   - Start the server:
     ```bash
     npm start
     ```

3. **Set Up Frontend**:
   ```bash
   cd Frontend
   npm install
   npm run dev
   ```

4. **Access the Application**:
   - Open your browser and navigate to `http://localhost:3000`.

---

## License
This project is licensed under the MIT License.