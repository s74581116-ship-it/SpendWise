# SpendWise — Expense Tracker

A full-stack expense tracker for **students, PG/hostel residents, and working professionals**. Track daily spending, set budgets, view charts, and get smart spending insights.

Works on **mobile phones, tablets, and desktop** browsers.

## Tech stack

- **Frontend:** React, Vite, Tailwind CSS, React Router, Axios, Recharts
- **Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcrypt

## Prerequisites

1. [Node.js](https://nodejs.org/) (v18+)
2. [MongoDB](https://www.mongodb.com/try/download/community) running locally **OR** a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster

## Quick setup (Windows)

```powershell
cd "c:\Users\dhara\OneDrive\Documents\Pg Project\spendwise"
.\SETUP.ps1
```

Or from the project root after Node.js is installed:

```powershell
npm run install:all
```

## Setup (step by step)

### 1. MongoDB

**Local:** Start MongoDB service on your PC.

**Atlas:** Create a cluster, get connection string, and put it in `backend/.env`:

```
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/spendwise
```

### 2. Backend

```powershell
cd "c:\Users\dhara\OneDrive\Documents\Pg Project\spendwise\backend"
npm install
npm run dev
```

Server runs at **http://localhost:5000**

### 3. Frontend (new terminal)

```powershell
cd "c:\Users\dhara\OneDrive\Documents\Pg Project\spendwise\frontend"
npm install
npm run dev
```

Open **http://localhost:5173** in your browser (try on phone using your PC's IP on same Wi‑Fi).

## Environment files

| File | Purpose |
|------|---------|
| `backend/.env` | MongoDB URI, JWT secret, port |
| `backend/.env.example` | Template |
| `frontend/.env` | API URL (`VITE_API_URL`) |

## Features

- Sign up / Login / Logout (JWT)
- Add, edit, delete expenses (category, date, payment method, notes)
- Dashboard with daily / weekly / monthly totals
- Budget with progress bar and warnings
- Pie, bar, and line charts
- Smart insights & savings tips
- Search and filter expenses
- Export monthly PDF report
- Dark / light theme toggle
- **Mobile:** bottom nav, slide-out menu, touch-friendly buttons

## API routes

| Method | Route |
|--------|-------|
| POST | `/api/auth/register` |
| POST | `/api/auth/login` |
| GET | `/api/auth/me` |
| GET/POST | `/api/expenses` |
| PUT/DELETE | `/api/expenses/:id` |
| GET | `/api/expenses/stats` |
| GET/PUT | `/api/budget` |
| GET | `/api/insights` |

## Troubleshooting

| Problem | Fix |
|---------|-----|
| `MongoDB connection refused` | Start MongoDB or fix `MONGODB_URI` in `.env` |
| `Network Error` on login | Ensure backend is running on port 5000 |
| Blank page after build | Check `VITE_API_URL` points to your API |

## Project structure

```
spendwise/
├── backend/     Express API + MongoDB
└── frontend/    React UI (responsive)
```

---

Built for hostel students, PG residents, and workers who want simple, smart expense tracking.
