# 📌 HRMS - Human Resource Management System

A full-stack web application that allows organisations to manage:

✅ Employees
✅ Teams
✅ Employee–Team Assignments
✅ Action Logs
✅ Secure Authentication

---

## 🚀 Features

### ✅ Authentication

* Organisation Registration
* Login with JWT
* Protected Routes
* Logout

### ✅ Employee Management

* Add Employee
* View Employee List
* Update Employee
* Delete Employee

### ✅ Team Management

* Add Team
* View Teams
* Update Team
* Delete Team

### ✅ Assignments

* Assign Employee → Team
* View Assignments
* Remove Assignment

### ✅ Action Logs

* Tracks Login, Create, Update, Delete, Assign actions
* Visible only to organisation

---

## 🏗️ Tech Stack

### **Frontend**

* React (Vite)
* Tailwind CSS
* Axios
* React Router

### **Backend**

* Node.js
* Express.js
* PostgreSQL
* Prisma ORM
* JWT Authentication
* Bcrypt

---

## 📁 Project Structure

```
hrms-assignment/
├── backend/
│   ├── src/
│   │   ├── modules/
│   │   ├── middlewares/
│   │   ├── app.js
│   │   └── server.js
│   ├── prisma/
│   ├── package.json
│   └── .env
└── frontend/
    ├── src/
    ├── package.json
    └── vite.config.js
```

---

## 🔧 Setup Instructions

### ✅ 1️⃣ Clone Repo

```bash
git clone <repo-url>
cd hrms-assignment
```

---

## ✅ 2️⃣ Backend Setup

```bash
cd backend
npm install
```

### Create `.env`

```
DATABASE_URL="postgresql://postgres:password@localhost:5432/hrmsdb?schema=public"
JWT_SECRET=your-secret-key
PORT=5000
```

### Run Migrations

```bash
npx prisma migrate dev --name init
```

### Start Backend

```bash
npm run dev
```

Backend runs on:

```
http://localhost:5000
```

---

## ✅ 3️⃣ Frontend Setup

```bash
cd ../frontend
npm install
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

## 🔐 Test Credentials

Create an organisation:

**Register**

```
POST http://localhost:5000/auth/register
```

Then login and use the app.

---

## 🌐 API Endpoints Overview

| Module      | Method | Endpoint         | Description           |
| ----------- | ------ | ---------------- | --------------------- |
| Auth        | POST   | /auth/register   | Register organisation |
| Auth        | POST   | /auth/login      | Login & get token     |
| Employees   | GET    | /employees       | List employees        |
| Employees   | POST   | /employees       | Create employee       |
| Employees   | PUT    | /employees/:id   | Update employee       |
| Employees   | DELETE | /employees/:id   | Delete employee       |
| Teams       | GET    | /teams           | List teams            |
| Teams       | POST   | /teams           | Create team           |
| Teams       | DELETE | /teams/:id       | Delete team           |
| Assignments | POST   | /assignments     | Assign employee       |
| Assignments | DELETE | /assignments/:id | Remove assignment     |
| Logs        | GET    | /logs            | View logs             |

✅ All except `/auth/*` require JWT.

---


## ✅ Deployment Notes (Optional)

Backend can be deployed to:

* Render
* Railway
* AWS
* Heroku (if enabled)

Frontend can be deployed to:

* Vercel
* Netlify
* Surge

PostgreSQL can be hosted on:

* Neon
* Supabase
* Railway

---

## ✅ Future Enhancements

* Edit employee/team
* Search & filter
* Pagination
* Role-based users
