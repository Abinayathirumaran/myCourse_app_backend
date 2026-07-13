# 🖥️ Course & Task Management Platform - Backend

This is the RESTful API backend built using Node.js, Express, and MongoDB (Mongoose). It handles authentication via JWT, route guards for roles (Admin vs. User), and handles courses and tasks data management.

## 🛠️ Tech Stack
* **Runtime Environment:** Node.js
* **Framework:** Express.js
* **Database:** MongoDB (via Mongoose ODM)
* **Security & Auth:** JSON Web Tokens (JWT), bcryptjs

---

## 📁 Project Structure
```text
├── config/             # Database connection setup
├── controllers/        # Business logic & Database queries (course, task, user)
├── middleware/         # Security guards (authz.middleware.js)
├── models/             # Mongoose Schemas (User, Course, Task)
├── routes/             # Express API endpoints grouped by role
├── security/           # Role verification checks (authentication.security.js)
└── server.js           # Application entry point