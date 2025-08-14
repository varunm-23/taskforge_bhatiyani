# TaskForge — Full Stack Assessment (Bhatiyani)

A simple task management dashboard that demonstrates a **React + MUI** frontend with **Chart.js** (via `react-chartjs-2`),
a **FastAPI** backend with SQLite CRUD, and a small **JSON Server** used by the frontend for some read-only stats.

This project follows the assessment requirements: React (with MUI), Chart.js, JSON Server, responsive UI,
Python backend with full CRUD, deployments, comments, `README.md`, `prompts.md`, and clean structure.

---

## Tech Stack

- **Frontend**: React + TypeScript, Vite, MUI, React Router, Axios, react-chartjs-2
- **Backend**: FastAPI (Python), SQLModel (SQLite)
- **Auxiliary**: JSON Server (for stats data)
- **Deployment suggestions**:
  - Frontend → Vercel
  - Backend → Heroku (Procfile included) or Render
  - JSON Server → Render (Node service)

## Project Structure

```
taskforge_bhatiyani/
├─ frontend/                # React + TS + Vite app (MUI + Chart.js)
│  ├─ public/
│  └─ src/
│     ├─ components/
│     ├─ pages/
│     ├─ App.tsx
│     ├─ main.tsx
│     ├─ api.ts
│     └─ types.ts
├─ backend/                 # FastAPI app (SQLite via SQLModel)
│  └─ app/
│     ├─ main.py
│     ├─ models.py
│     └─ database.py
├─ json-server/             # JSON Server for stats
│  └─ db.json
├─ README.md                # You are here
└─ prompts.md               # AI usage documentation
```

## How to Run Locally

### 1) Backend (FastAPI)
```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
Backend will be on `http://localhost:8000` and Swagger docs at `http://localhost:8000/docs`.

### 2) JSON Server
```bash
cd json-server
npm install
npm run start
```
JSON Server will be on `http://localhost:4000` (serves `/stats` and more).

### 3) Frontend (React + Vite)
```bash
cd frontend
npm install
cp .env.example .env   # ensure the URLs are correct if you changed ports
npm run dev
```
Frontend runs on `http://localhost:5173` by default.

---

## Environment Variables (Frontend)

Create `frontend/.env` (copy from `.env.example`) and set these:

```
VITE_API_URL=http://localhost:8000
VITE_JSON_SERVER_URL=http://localhost:4000
```

---

## Deployment Steps (Suggested)

### A) Backend → **Heroku**
1. Create a new Heroku app.
2. Set buildpacks automatically (Python). Ensure `runtime.txt` is present.
3. Deploy from GitHub repo or push via Heroku CLI.
4. After deploy, open the app (e.g., `https://your-heroku-app.herokuapp.com/docs`).

### B) JSON Server → **Render**
1. Push this repo to GitHub.
2. In Render, create a **Web Service**, source = your GitHub repo, **Root Directory** = `json-server`.
3. Set **Start Command** to `npm start`.
4. On deploy success, note the live URL (e.g., `https://taskforge-json.onrender.com`).

### C) Frontend → **Vercel**
1. Import GitHub repo to Vercel.
2. Set **Root Directory** = `frontend`.
3. **Framework Preset** = Vite.
4. **Build Command** = `npm run build`. **Output directory** = `dist`.
5. **Environment Variables**:
   - `VITE_API_URL = <your-backend-live-url>`
   - `VITE_JSON_SERVER_URL = <your-json-server-live-url>`
6. Deploy and share the frontend live URL.

---

## API (FastAPI)

Base URL: `/`

- `GET /health` → Health check.
- `GET /tasks` → List all tasks.
- `POST /tasks` → Create task.
- `GET /tasks/{task_id}` → Get task by id.
- `PUT /tasks/{task_id}` → Update task by id.
- `DELETE /tasks/{task_id}` → Delete task by id.

---

## Submission Checklist

- [x] React with MUI
- [x] Chart.js integrated (via `react-chartjs-2`)
- [x] JSON Server used by frontend
- [x] Python backend with full CRUD (FastAPI + SQLite)
- [x] Deployment instructions provided
- [x] Repo name: `taskforge_bhatiyani`
- [x] README.md and prompts.md included
- [x] Commented code
- [x] Responsive frontend
- [x] Clean Git commit strategy suggested
- [x] AI usage documented in `prompts.md`

---

## Suggested Clean Commit History

- `chore: scaffold vite + ts + mui`
- `feat(api): fastapi models and CRUD`
- `feat(frontend): task list + create form`
- `feat(frontend): dashboard with chart.js`
- `chore(json): add json-server and data`
- `feat: env wiring + ci tweaks`
- `docs: add README and prompts`
- `fix: polish styles and comments`

Good luck! 🎯
