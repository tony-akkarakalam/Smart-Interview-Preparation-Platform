# Smart Interview Preparation Platform

A full-stack interview preparation system with AI-enhanced answer evaluation, resume-based question generation, progress analytics, gamification, and a premium React interface.

## Stack

- Frontend: React, Vite, Tailwind CSS, Framer Motion, Recharts
- Backend: Node.js, Express, MongoDB Atlas, NVIDIA API
- Deploy: Vercel for `frontend`, Render for `backend`

## Project Structure

```text
frontend/
  src/
    components/
    pages/
    hooks/
    api/
backend/
  src/
    config/
    data/
    middleware/
    models/
    routes/
    services/
```

## Local Setup

### Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Backend defaults to `http://localhost:5000`.

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend defaults to `http://localhost:5173`.

## Environment Variables

Backend:

```env
PORT=5000
MONGODB_URI=mongodb+srv://...
FRONTEND_URL=http://localhost:5173
NVIDIA_API_KEY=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
NVIDIA_MODEL=meta/llama-3.1-8b-instruct
```

Frontend:

```env
VITE_API_URL=http://localhost:5000/api
```

If `NVIDIA_API_KEY` or MongoDB is not configured, the app still works locally with rule-based evaluation and in-memory progress.

## API Routes

- `GET /api/questions`
- `POST /api/evaluate`
- `POST /api/resume-parse`
- `GET /api/progress`

## Deployment

### Render Backend

1. Create a Web Service from this repo.
2. Root directory: `backend`
3. Build command: `npm install`
4. Start command: `npm start`
5. Add environment variables from `backend/.env.example`.

### Vercel Frontend

1. Import the repo in Vercel.
2. Root directory: `frontend`
3. Build command: `npm run build`
4. Output directory: `dist`
5. Set `VITE_API_URL` to your Render backend URL plus `/api`.

