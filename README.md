# 💰 Pot Management & Auto-Savings System

## 📌 Introduction

The **Pot Management & Auto-Savings System** is a full-stack application designed to help users save money efficiently through automated contributions. Users can create savings “pots”, schedule automatic deposits (daily, weekly, monthly), track transactions, and monitor interest growth.

This project solves the problem of **manual saving discipline** by introducing automation, visibility, and control over savings.

---

## 🧩 Project Type

**Fullstack Application (Frontend + Backend)**

---

## 🌐 Deployed App

* Frontend: https://your-frontend-link
* Backend: https://your-backend-link
* Database: MongoDB Atlas (Cloud)

---

## 📁 Directory Structure

```
my-app/
├─ backend/
│  ├─ models/
│  ├─ routes/
│  ├─ controllers/
│  ├─ config/
│  └─ server.js
├─ frontend/
│  ├─ components/
│  ├─ pages/
│  ├─ services/
│  └─ App.js
```

---

## 🎥 Video Walkthrough

* User Flow Demo (1–3 mins): [Add Link]
* Codebase Explanation (1–5 mins): [Add Link]

---

## ✨ Features

* 🔁 Automated Savings (Daily / Weekly / Monthly via cron jobs)
* 💸 Interest Calculation System
* 📊 Transaction History Tracking
* ⏸️ Pot Lifecycle Management (Activate / Pause / Resume / Close)
* 🔔 Real-time Notifications
* 🔍 Advanced Filtering & Search
* 📱 Responsive UI

---

## 🧠 Design Decisions & Assumptions

* Used **cron jobs** for scheduled auto-deductions
* Followed **MVC architecture** for backend scalability
* Used **MongoDB** for flexible schema design
* Designed system assuming single-user context (can extend to auth)

---

## ⚙️ Installation & Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/savings-app.git
cd savings-app
```

### 2. Install dependencies

```bash
cd backend
npm install

cd ../frontend
npm install
```

### 3. Setup environment variables

Create a `.env` file inside backend:

```env
PORT=5000
MONGO_URI=your_mongodb_connection
```

### 4. Run the application

```bash
# Start backend
npm run server

# Start frontend
npm start
```

---

## 🚀 Usage

* Create a savings pot
* Set auto-saving frequency
* Track savings and transaction history
* Pause/resume pots anytime

---

## 🔐 Credentials

*(If authentication is implemented)*

Example:

```
Email: test@example.com  
Password: 123456
```

---

## 🔗 API Endpoints

### 🟢 Pots

* `GET /api/pots` → Retrieve all pots
* `POST /api/pots` → Create new pot
* `PUT /api/pots/:id` → Update pot (pause/resume)
* `DELETE /api/pots/:id` → Delete pot

### 🟡 Transactions

* `GET /api/transactions` → Retrieve transaction history
* `POST /api/transactions` → Add transaction

---

## 🧰 Technology Stack

### Frontend

* HTML, CSS, JavaScript

### Backend

* Node.js, Express.js

### Database

* MongoDB

### Tools

* node-cron (for scheduling)
* Postman (API testing)

---

## 📸 Screenshots

*(Add screenshots here to improve visibility)*

---

## 📬 Contact

* Email: [babakhalilmalyam2@gmail.com](mailto:babakhalilmalyam2@gmail.com)
* Portfolio: https://babakhalil-portfolio.vercel.app/
