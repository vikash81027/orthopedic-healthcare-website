# OrthoPlus - Orthopedic Healthcare Website

OrthoPlus is a full-stack healthcare web application for an orthopedic clinic.  
It provides a modern public website, service and doctor listings, appointment booking, contact form, testimonials, healthcare news, and user authentication.

## Project Highlights

- Responsive healthcare website built with React and Tailwind CSS.
- Fast REST API backend using FastAPI and SQLAlchemy.
- Authentication with JWT (signup, login, current user).
- Dynamic content for doctors, services, testimonials, appointments, and news.
- Production-ready structure with separate frontend and backend modules.

## Tech Stack

### Frontend

- React 19
- Vite 8
- React Router DOM
- Tailwind CSS 4
- Framer Motion
- Lucide React Icons
- ESLint 9

### Backend

- FastAPI
- Uvicorn
- SQLAlchemy
- PyMySQL
- Pydantic
- python-jose (JWT)
- passlib (password hashing)
- python-dotenv
- NewsAPI integration

### Database

- MySQL (via `DATABASE_URL`)

## Project Structure

```text
orthopedic-healthcare-website/
|- src/                          # Frontend (React + Vite)
|  |- components/
|  |- pages/
|  |- api.js                     # Frontend API client
|  |- App.jsx                    # Routes and auth state
|
|- ortho-backend/                # Backend (FastAPI)
|  |- main.py                    # FastAPI app entry
|  |- routes/                    # API route modules
|  |- models/                    # SQLAlchemy models
|  |- schemas/                   # Pydantic schemas
|  |- services/                  # External service integrations
|  |- utils/                     # Auth helpers and utilities
|  |- database/                  # DB session/engine config
|  |- seed.py                    # Initial seed data
|
|- package.json
|- README.md
```

## Features

- Public website pages:
  - Home
  - About
  - Services
  - Doctors
  - Contact
  - Article details
- Patient actions:
  - Sign up
  - Login
  - JWT-based session
  - Profile menu in navbar (username + logout)
- Clinic operations:
  - Book appointment
  - Contact submission
  - Display doctors, services, testimonials
  - Fetch and display orthopedic news

## Authentication Flow

- User logs in from frontend (`/login`) using username/email + password.
- Backend validates credentials at `POST /auth/login`.
- Frontend stores:
  - `access_token` in localStorage
  - user object in localStorage
- On app load, frontend validates token via `GET /auth/me`.
- Navbar updates automatically for logged-in/logged-out state.
- Cross-tab auth sync is enabled using browser `storage` events.

## API Endpoints (Backend)

Base URL (local): `http://127.0.0.1:8000`

- `GET /` - API health message
- `GET /doctors/` - list doctors
- `GET /services/` - list services
- `GET /testimonials/` - list testimonials
- `GET /news/` - orthopedic news
- `POST /appointments/` - create appointment
- `POST /contact/` - submit contact message
- `POST /auth/signup` - register user
- `POST /auth/login` - login and return JWT + user
- `GET /auth/me` - get current user from Bearer token

## Local Setup

## 1) Clone Repository

```bash
git clone <your-repo-url>
cd orthopedic-healthcare-website
```

## 2) Frontend Setup

```bash
npm install
npm run dev
```

Frontend runs on: `http://127.0.0.1:5173`

### Frontend Environment Variable

Create a `.env` in project root (optional if backend is local default):

```env
VITE_API_URL=http://127.0.0.1:8000
```

## 3) Backend Setup

```bash
cd ortho-backend
python -m venv .venv
```

### Activate virtual environment

Windows (PowerShell):

```powershell
.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create backend `.env` inside `ortho-backend/`:

```env
DATABASE_URL=mysql+pymysql://<user>:<password>@<host>:<port>/<database>
SECRET_KEY=replace-with-a-strong-secret
NEWS_API_KEY=your-newsapi-key
```

Run backend:

```bash
uvicorn main:app --reload --port 8000
```

Backend docs:

- Swagger UI: `http://127.0.0.1:8000/docs`
- ReDoc: `http://127.0.0.1:8000/redoc`

## Frontend Scripts

- `npm run dev` - run local dev server
- `npm run build` - create production build
- `npm run preview` - preview production build
- `npm run lint` - run ESLint checks

## Management & Maintenance Notes

Use this checklist to keep the repository organized and easy to maintain:

- Keep frontend and backend changes in separate commits where possible.
- Do not commit secrets (`.env`, API keys, DB passwords).
- Run lint/build before pushing:
  - `npm run lint`
  - `npm run build`
- Test core flows before release:
  - signup/login/logout
  - appointment form submit
  - contact form submit
  - navbar auth state in multiple tabs
- Update this README whenever:
  - new endpoint is added
  - auth flow changes
  - setup steps or env variables change

## Deployment Notes (High Level)

- Frontend can be deployed to Vercel/Netlify/static hosting.
- Backend can be deployed to any Python server (Render, VPS, Docker, etc.).
- Ensure CORS origins in backend include production frontend domain.
- Use production database credentials and a strong `SECRET_KEY`.

## License

This project is for educational and portfolio use.  
Add your preferred license (MIT/Apache-2.0/etc.) before public release.
