# Hillwoods Academy — Saket Nagar (3rd Branch)

Full-stack JavaScript website divided into `frontend/` (React + Vite + Tailwind CSS v4 + Framer Motion + GSAP) and `backend/` (Node.js + Express + MongoDB / Mongoose).

## Project Structure

- `frontend/` — React (`JSX` / `JS`) client application
- `backend/` — Express REST API connected to MongoDB (`Notice`, `Inquiry`, `Contact` collections)

## Quick Start

### 1. Backend (MongoDB + Express API)

1. Ensure MongoDB is running locally (or update `MONGODB_URI` in `backend/.env` with your MongoDB Atlas connection string).
2. Start the backend server:
   ```bash
   cd backend
   npm install
   npm run dev
   ```
   The API runs on `http://localhost:5000` and automatically seeds default Saket Nagar 3rd Branch notices if the `notices` collection is empty.

### 2. Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```
The frontend runs on `http://localhost:5173`.

### Admin Dashboard

- Route: `/admin`
- Default admin passkey (`ADMIN_KEY` in `backend/.env`): `hillwoods2025`
