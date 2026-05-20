# StockPilot . MERN Stock Portfolio Management Platform

A modern full-stack stock market portfolio management platform built with the MERN stack.
StockPilot allows users to track stocks, manage portfolios, create watchlists, and monitor market performance through a professional fintech dashboard UI.

---

## 🚀 Features

### 🔐 Authentication System

* JWT-based authentication
* Secure login/logout
* Persistent user sessions
* Protected API routes

### 📈 Stock Market Dashboard

* View all available stocks
* Real-time styled stock indicators
* Green/red price movement highlights
* Search and filter stocks

### 💼 Portfolio Management

* Add stocks to portfolio
* Track quantity and buying price
* Profit/Loss calculations
* Current portfolio valuation

### ⭐ Watchlist System

* Save favorite stocks
* Remove from watchlist
* Quick monitoring dashboard

### 🎨 Professional UI/UX

* Modern fintech dashboard
* Dark glassmorphism theme
* Fully responsive design
* Interactive tables and cards
* Toast notifications
* Smooth user experience

### ⚡ Backend Features

* RESTful API architecture
* MongoDB database integration
* Express middleware architecture
* Mongoose models and relationships
* Authentication middleware
* Error handling system

---

# 🛠️ Tech Stack

## Frontend

* React.js
* React Router DOM
* Tailwind CSS
* Axios
* Lucide React Icons

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* bcryptjs

---

# 📂 Project Structure

```bash
stockpilot/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── server.js
│   │
│   ├── .env
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── data/
│   │   └── main.jsx
│   │
│   ├── .env
│   └── package.json
│
└── README.md
```

---

# 📸 Screenshots

## Dashboard


![Dashboard](./screenshots/dashboard.png)


## All Stocks


![All Stocks](./screenshots/stocks.png)


## Portfolio

![Portfolio](./screenshots/portfolio.png)

## Watchlist


![Watchlist](./screenshots/watchlist.png)

> Create a `screenshots` folder in the root directory and place your images there.

---

# ⚙️ Environment Variables

## Backend `.env`

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/stockpilot
JWT_SECRET=your_secret_key
```

## Frontend `.env`

```env
VITE_API_URL=http://localhost:5000/api
```

---

# 📦 Installation

## 1. Clone Repository

```bash
git clone <your-repo-url>
cd stockpilot
```

---

# 🔧 Backend Setup

```bash
cd backend
npm install
```

## Seed Database

```bash
npm run seed
```

## Run Backend

```bash
npm run dev
```

Backend runs on:

```bash
http://localhost:5000
```

---

# 🎨 Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

---

# 🔑 Demo Credentials

```txt
Email: admin@stockpilot.dev
Password: admin123
```

---

# 📡 API Endpoints

## Auth Routes

```http
POST /api/auth/login
POST /api/auth/register
```

## Stock Routes

```http
GET /api/stocks
POST /api/stocks
```

## Portfolio Routes

```http
GET /api/portfolio
POST /api/portfolio
DELETE /api/portfolio/:id
```

## Watchlist Routes

```http
GET /api/watchlist
POST /api/watchlist
DELETE /api/watchlist/:id
```

---

# ✨ Future Improvements

* Real-time stock APIs
* Live charts integration
* Advanced analytics dashboard
* Stock price alerts
* Admin analytics panel
* AI-powered stock recommendations
* WebSocket live updates
* Mobile app version

---

# 🧠 Learning Outcomes

This project demonstrates:

* Full-stack MERN development
* JWT authentication
* REST API development
* MongoDB schema design
* React state management
* Protected routes
* Modern UI/UX design
* Backend architecture
* API integration
* Professional project structuring

---

# 👨‍💻 Author

Developed by Abdullah Niaz

GitHub: [Abdullah-Niaz](https://github.com/Abdullah-Niaz)

LinkedIn: [Abdullah Niaz](https://linkedin.com/in/abdullah-niaz)