# 🚀 CodeLensAI

> **AI-powered code review platform that analyzes your code, identifies potential issues, and provides intelligent suggestions for improvement.**

CodeLensAI is a full-stack AI-powered code review application built with the **MERN stack**. It allows developers to submit code and receive AI-generated reviews, while authenticated users can manage their profiles and access their previous reviews.

The application is deployed with a **React frontend on Vercel**, a **Node.js/Express backend on Render**, and **MongoDB** for persistent data storage.

---

## ✨ Features

### 🤖 AI Code Review

* Submit source code for AI-powered analysis.
* Get intelligent feedback on your code.
* Identify potential bugs and issues.
* Receive suggestions for improving code quality.
* Generate explanations that are easier to understand.

### 🔐 Authentication & Authorization

* User registration and login.
* Secure authentication using cookies/JWT.
* Protected dashboard and review functionality.
* Logout functionality.
* Authenticated user information through `/auth/me`.

### 👤 User Profile

* View user information.
* Update name and email.
* Profile avatar generated from the user's name.
* Delete account functionality.

### 📊 Dashboard

* Personalized user dashboard.
* Access previously generated code reviews.
* User profile management.
* Responsive dashboard interface.

### 💾 MongoDB Database

* Persistent user storage.
* Store generated code reviews.
* Store user information.
* Manage user accounts.

### 📱 Responsive UI

* Responsive navbar.
* Mobile hamburger menu.
* Responsive dashboard.
* Responsive profile modal.
* Mobile-friendly forms and buttons.

### 🌐 Production Deployment

* Frontend deployed on Vercel.
* Backend deployed on Render.
* MongoDB used as the production database.
* Environment-specific API configuration.
* CORS configured for both local development and production.

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Vite
* Tailwind CSS
* React Router
* Axios
* Framer Motion
* Lucide React
* shadcn/ui

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT / Cookie-based authentication
* CORS
* REST APIs

### AI

* AI-powered code analysis
* AI-generated code review and suggestions

### Deployment

* **Frontend:** Vercel
* **Backend:** Render
* **Database:** MongoDB Atlas

---

## 🏗️ Project Architecture

```text
                    ┌─────────────────────┐
                    │      User           │
                    │  Browser / Mobile   │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │   React + Vite      │
                    │     Frontend        │
                    │      Vercel         │
                    └──────────┬──────────┘
                               │
                         REST API
                               │
                               ▼
                    ┌─────────────────────┐
                    │  Node.js + Express  │
                    │      Backend        │
                    │       Render        │
                    └───────┬─────┬───────┘
                            │     │
                  ┌─────────┘     └──────────┐
                  ▼                          ▼
        ┌──────────────────┐       ┌──────────────────┐
        │   MongoDB Atlas  │       │   AI Service     │
        │     Database     │       │  Code Analysis   │
        └──────────────────┘       └──────────────────┘
```

---

## 📂 Project Structure

```text
CodeLensAI/
│
├── frontend/
│   │
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js
│   │   │
│   │   ├── components/
│   │   │   ├── dashboard/
│   │   │   ├── ui/
│   │   │   └── ...
│   │   │
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── public/
│   ├── .env
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   │
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   ├── .env
│   └── package.json
│
└── README.md
```

---

# ⚙️ Installation & Setup

## 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
```

```bash
cd CodeLensAI
```

---

# 🎨 Frontend Setup

Navigate to the frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:3000
```

Start the development server:

```bash
npm run dev
```

The frontend will normally run at:

```text
http://localhost:5173
```

---

# 🖥️ Backend Setup

Open another terminal:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file.

Example:

```env
PORT=3000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

FRONTEND_URL=http://localhost:5173

AI_API_KEY=your_ai_api_key
```

Start the backend:

```bash
npm start
```

or, if using nodemon:

```bash
npm run dev
```

The backend will run at:

```text
http://localhost:3000
```

---

# 🔑 Environment Variables

## Frontend

```env
VITE_API_URL=http://localhost:3000
```

For production, configure the Vercel environment variable as:

```env
VITE_API_URL=https://your-backend.onrender.com
```

## Backend

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
FRONTEND_URL=http://localhost:5173
AI_API_KEY=your_ai_api_key
REDIS_URL=redis://localhost:6379
```

> **Important:** Never commit `.env` files or API secrets to GitHub.

---

# 🔐 Authentication Flow

CodeLensAI uses authenticated API requests to protect user-specific resources.

```text
User
 │
 ▼
Login / Register
 │
 ▼
Backend Authentication
 │
 ▼
JWT / Authentication Cookie
 │
 ▼
Protected API Requests
 │
 ▼
Dashboard
```

The frontend uses Axios for API communication.

Example:

```js
const { data } = await api.get("/auth/me", {
    withCredentials: true,
});
```

---

# 🤖 AI Code Review Flow

```text
User submits code
        │
        ▼
Frontend
        │
        ▼
POST request to backend
        │
        ▼
Backend validates request
        │
        ▼
AI analyzes submitted code
        │
        ▼
AI-generated review
        │
        ▼
Backend stores review
        │
        ▼
Frontend displays result
```

---

# 🔌 API Endpoints

## Authentication

| Method | Endpoint         | Description            |
| ------ | ---------------- | ---------------------- |
| POST   | `/auth/register` | Register a new user    |
| POST   | `/auth/login`    | Login user             |
| POST   | `/auth/logout`   | Logout user            |
| GET    | `/auth/me`       | Get authenticated user |
| PUT    | `/auth/profile`  | Update profile         |
| DELETE | `/auth/delete`   | Delete account         |

## Code Review

The application also provides endpoints for submitting code for AI analysis and storing/retrieving generated reviews.

> Endpoint names may vary depending on the current backend implementation.

---

# 🌍 Deployment

## Frontend — Vercel

The React/Vite frontend is deployed on Vercel.

Production environment variable:

```env
VITE_API_URL=https://your-backend.onrender.com
```

A `vercel.json` rewrite is used so React Router routes such as:

```text
/login
/dashboard
/review
```

work correctly when accessed directly or refreshed.

Example:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

---

## Backend — Render

The Express backend is deployed on Render.

Production environment variables should be configured directly in Render rather than committed to GitHub.

Example:

```env
PORT=10000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
FRONTEND_URL=https://your-frontend.vercel.app
AI_API_KEY=your_ai_api_key
```

> Render provides the production `PORT` through its environment. Your Express server should use `process.env.PORT`.

---

# 💳 Payment System

> 🚧 **Coming Soon**

A payment system will be integrated to introduce premium features.

Planned functionality:

* Free and premium plans
* Payment checkout
* Payment verification
* Subscription/premium status
* MongoDB payment records
* Premium feature restrictions
* Test-mode payment integration

The payment gateway will be integrated securely through the backend so that secret payment credentials are never exposed to the frontend.

---

# 🛡️ Security

CodeLensAI follows several important security practices:

* Environment variables for sensitive credentials.
* JWT/cookie-based authentication.
* Protected API routes.
* CORS configuration.
* Backend-side authentication checks.
* API secrets kept outside the frontend.
* `.env` excluded from Git.

Example `.gitignore`:

```gitignore
node_modules/
.env
.env.local
.env.production
dist/
```

---

# 🧪 Local Development

Run the frontend:

```bash
cd frontend
npm run dev
```

Run the backend in another terminal:

```bash
cd backend
npm run dev
```

Then open:

```text
http://localhost:5173
```

---


# 🎯 Learning Outcomes

This project demonstrates practical experience with:

* Full-stack MERN development
* REST API development
* Authentication and authorization
* JWT and cookies
* MongoDB and Mongoose
* AI API integration
* Axios
* React Router
* Responsive UI development
* Tailwind CSS
* Production environment variables
* CORS configuration
* Vercel deployment
* Render deployment
* Debugging production issues
* Full-stack application architecture

---

# 👨‍💻 Author

**Kunal Bhardwaj**

# ⭐ Support

If you found this project useful or interesting, consider giving the repository a ⭐ on GitHub.

---

## 📄 License

This project is for educational and portfolio purposes.
