# FactoryFlow — Full Stack Setup Guide

## Project Structure

```
factoryflow/          ← Your existing frontend (React + Vite + TypeScript)
factoryflow-backend/  ← NEW Express.js backend API
```

---

## 🚀 Quick Start

### 1. Start the Backend

```bash
cd factoryflow-backend
npm install
node src/index.js
```

Backend runs at: **http://localhost:3001**

### 2. Start the Frontend

```bash
cd factoryflow
npm install
npm run dev
```

Frontend runs at: **http://localhost:5173**

---

## 🔑 Demo Login

| Field    | Value                    |
|----------|--------------------------|
| Email    | james@factoryflow.io     |
| Password | password123              |

---

## 🗂️ API Endpoints

All endpoints (except `/api/auth/login`) require a JWT bearer token in the `Authorization` header.

### Auth
| Method | Endpoint           | Description     |
|--------|--------------------|-----------------|
| POST   | /api/auth/login    | Login           |
| GET    | /api/auth/me       | Get current user|
| POST   | /api/auth/logout   | Logout          |

### Dashboard
| Method | Endpoint        | Description              |
|--------|-----------------|--------------------------|
| GET    | /api/dashboard  | All dashboard data       |

### Workers
| Method | Endpoint           | Description         |
|--------|--------------------|---------------------|
| GET    | /api/workers       | List (with filters) |
| POST   | /api/workers       | Add worker          |
| PATCH  | /api/workers/:id   | Update worker       |
| DELETE | /api/workers/:id   | Remove worker       |

### Production
| Method | Endpoint                    | Description          |
|--------|-----------------------------|----------------------|
| GET    | /api/production/lines       | All lines + summary  |
| PATCH  | /api/production/lines/:id   | Update line          |
| GET    | /api/production/weekly      | Weekly chart data    |
| GET    | /api/production/hourly      | Hourly chart data    |
| GET    | /api/production/attendance  | Attendance chart     |
| GET    | /api/production/breakdown   | Dept breakdown (pie) |

### Alerts
| Method | Endpoint                      | Description         |
|--------|-------------------------------|---------------------|
| GET    | /api/alerts                   | List alerts         |
| POST   | /api/alerts                   | Create alert        |
| PATCH  | /api/alerts/:id/acknowledge   | Acknowledge one     |
| PATCH  | /api/alerts/acknowledge-all   | Acknowledge all     |
| DELETE | /api/alerts/:id               | Dismiss alert       |

### Settings
| Method | Endpoint                    | Description           |
|--------|-----------------------------|-----------------------|
| GET    | /api/settings               | Get all settings      |
| PATCH  | /api/settings/profile       | Update profile        |
| PATCH  | /api/settings/factory       | Update factory info   |
| PATCH  | /api/settings/notifications | Update notifications  |
| PATCH  | /api/settings/password      | Change password       |

---

## 📁 New Frontend Files

| File                          | What changed                            |
|-------------------------------|-----------------------------------------|
| `src/app/api.ts`              | NEW — central API client with all calls |
| `src/app/pages/Login.tsx`     | Real JWT login with error handling      |
| `src/app/pages/Dashboard.tsx` | Fetches live data from /api/dashboard   |
| `src/app/pages/Workers.tsx`   | Full CRUD via /api/workers              |
| `src/app/pages/Alerts.tsx`    | Acknowledge/dismiss via /api/alerts     |
| `src/app/components/Layout.tsx` | Real logout via /api/auth/logout      |

---

## 🔧 Environment Variables

**Backend** (`factoryflow-backend/.env`):
```
PORT=3001
JWT_SECRET=your-super-secret-key-change-this-in-production
FRONTEND_URL=http://localhost:5173
```

**Frontend** (`factoryflow/.env.local`):
```
VITE_API_URL=http://localhost:3001/api
```

---

## 🗄️ Database Note

This backend uses **in-memory storage** — data resets on server restart.

To add a real database (SQLite, PostgreSQL, MongoDB), replace `src/db/store.js` arrays with real DB queries. The route handlers don't need to change.
