# Personal Task Management App (MERN)

Tech: React (Vite) + Node/Express + MongoDB + JWT.

## Project structure

- `backend/` Express REST API (JWT auth, Tasks CRUD)
- `frontend/` React UI (Login/Signup, Dashboard, Filters)

## Prerequisites

- Node.js 18+
- MongoDB running locally or a MongoDB Atlas URI

## Setup

### Backend

1. Create `backend/.env` from `backend/.env.example`
2. Install and run:

```bash
cd backend
npm install
npm run dev
```

API runs on `http://localhost:<PORT>` (default in `.env.example` is `5002`).

### Frontend

1. Create `frontend/.env` from `frontend/.env.example`
2. Install and run:

```bash
cd frontend
npm install
npm run dev
```

App runs on `http://localhost:5173`.
If that port is busy, Vite will automatically pick the next available port and print it in the terminal output.

## API (quick)

- `POST /api/auth/signup` { name, email, password }
- `POST /api/auth/login` { email, password }
- `GET /api/tasks?completed=true|false` (Bearer token)
- `POST /api/tasks` { title, description? } (Bearer token)
- `PATCH /api/tasks/:id` { title?, description?, completed? } (Bearer token)
- `DELETE /api/tasks/:id` (Bearer token)

