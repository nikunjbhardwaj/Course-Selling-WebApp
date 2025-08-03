# 📚 Course Selling App – Backend (MERN Stack)

This is the backend of a full-stack **course-selling platform** built with **Node.js, Express, and MongoDB**. It supports separate user and admin flows, JWT authentication, course management, and purchase tracking.

---

## 🚀 Features

- 🔐 JWT-based authentication for Users and Admins
- 👨‍🏫 Admins can create, update, and delete courses
- 🧑‍🎓 Users can view and purchase available courses
- 🛡️ Protected routes using custom middlewares
- 🗃️ MongoDB for data storage with Mongoose

---

## 🛠️ Tech Stack

- **Backend:** Node.js, Express
- **Database:** MongoDB + Mongoose
- **Authentication:** JWT, bcrypt
- **Tools:** dotenv, Postman, Git, nodemon

---

## ⚙️ Getting Started

### 🔄 1. Clone the repo

```bash
git clone https://github.com/nikunjbhardwaj/course-selling-app.git
cd backend
```
### 📦 2. Install dependencies
```bash
npm install
```
### 🔐 3. Setup environment variables

Create a `.env` file and add the following:

```env
MONGO_URL=your_mongodb_url
JWT_USER_PASSWORD=your_user_jwt_secret
JWT_ADMIN_PASSWORD=your_admin_jwt_secret
``` 
### ▶️ 4. Start the server

```bash
npm start
```

## 📁 Folder Structure

```
backend/
├── config.js                 # Loads JWT secrets from .env
├── db.js                     # Mongoose models and MongoDB connection
├── index.js                  # App entry point
├── .env.example              # Sample environment file
├── .gitignore
├── package.json

├── middleware/
│   ├── adminMiddleware.js    # Middleware to verify admin token
│   └── userMiddleware.js     # Middleware to verify user token

├── routes/
│   ├── admin.js              # Admin routes (signup, login, create course)
│   ├── user.js               # User routes (signup, login, purchase)
│   └── course.js             # Public course-related routes
```
