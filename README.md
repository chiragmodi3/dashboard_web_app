# 🧩 Features
🔐 Authentication

User Signup & Login
JWT-based authentication
Protected routes
Logout functionality

📋 Task Management

Create new tasks
View task list
Edit tasks
Delete tasks
Task status (Pending / Completed)

# Technology Stack
1️⃣ Backend
FastAPI
Uvicorn
JWT Authentication
Mysql

2️⃣ Frontend
React (Create React App)
Tailwind CSS
React Router DOM
Fetch API

# Backend Setup
1️⃣ Create Virtual Environment
cd backend
python -m venv venv
venv\Scripts\activate

2️⃣ Install Dependencies
pip install -r requirements.txt

3️⃣ Run Backend Server
uvicorn app.main:app --reload --port 9000

Backend runs on:
http://127.0.0.1:9000

# Frontend Setup
1️⃣ Install Dependencies
cd frontend
npm install

2️⃣ Run Frontend Server
npm start

Frontend runs on:
http://localhost:3000

# Database Creation
1️⃣ Create Database
CREATE DATABASE task_manager;
USE task_manager;

## 🧪 Postman Collection

A Postman collection is included for API testing.

File:
Task Management API.postman_collection.json

Import into Postman and set:
- base_url = http://localhost:9000
- token = JWT token from login response