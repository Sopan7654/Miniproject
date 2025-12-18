# Task Manager with RBAC (Role-Based Access Control)

A professional, full-stack Task Management application designed to demonstrate robust authentication, role-based permissions, and modern web development practices.

## ✨ Features

### 🔐 Authentication & Security

- **JWT-Based Auth**: Secure session management using JSON Web Tokens.
- **Password Hashing**: Industry-standard encryption using `bcryptjs`.
- **Protected Routes**: Frontend navigation guards and Backend middleware API protection.

### 👤 Role-Based Functionality

- **Administrator**:
  - Full visibility of all tasks in the system.
  - Ability to create and assign tasks to specific users.
  - Ability to set task priorities (Low, Medium, High).
  - Access to a bird's-eye view of team progress.
- **Regular User**:
  - Personalized dashboard showing only assigned tasks.
  - Ability to update task status (To Do, In Progress, Completed).
  - Clean, focused interface for productivity.

### 🎨 Design & UI

- **Premium Dark Mode**: A sleek, modern aesthetic using CSS variables.
- **Responsive Layout**: Fully functional on desktop, tablet, and mobile.
- **Priority Indicators**: Visual cues for task urgency.

## 🛠️ Tech Stack

- **Frontend**: React (Vite), React Router, Axios, Lucide Icons
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Deployment Ready**: Standardized environment configuration.

## 🚀 Getting Started

### 1. Prerequisites

- Node.js (v16+)
- MongoDB (Atlas or Local)

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
```

Seed the initial Admin user:

```bash
node seed.js
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## 📂 Project Structure

```text
├── backend/
│   ├── middleware/    # Auth & RBAC logic
│   ├── models/        # Mongoose schemas (User, Task)
│   ├── routes/        # Express API endpoints
│   ├── server.js      # Entry point
│   └── seed.js        # Initial data script
├── frontend/
│   ├── src/
│   │   ├── api/       # Axios configuration
│   │   ├── components/# Reusable UI elements
│   │   ├── context/   # Global Auth state
│   │   └── pages/     # Dashboard views
└── README.md
```

## � User Registration

To create regular user accounts for testing task assignments:

1. Ensure the frontend is running.
2. Visit: [http://localhost:5174/register](http://localhost:5174/register)
3. Fill in the details and select the **"User"** role.
4. Once registered, these users will appear in the Admin's "Assign To" dropdown.

## �🔑 Default Credentials

After running `node seed.js`, you can log in with:

- **Email**: `admin@taskmanager.com`
- **Password**: `adminpassword123`
