# MERN Task Manager - Take-Home Assignment

This project is a **minimal but complete** MERN stack implementation matching the take-home assignment:
- Node.js + Express backend with MongoDB (Mongoose)
- JWT authentication (roles: admin, member)
- Task CRUD with filters, pagination, activity log, and basic stats
- React frontend with Login/Register, Tasks list, Task form, Admin users management and Stats

## Structure
- backend/ - Express API
- frontend/ - React app (Create React App structure)

## Quick start (local)
1. Start MongoDB (local or Atlas).
2. Backend:
```bash
cd backend
cp .env.example .env
# edit .env to set MONGO_URI and JWT_SECRET
npm install
npm run dev
```
3. Frontend:
```bash
cd frontend
npm install
npm start
```

The frontend expects the API at `http://localhost:5000/api` by default. Adjust `REACT_APP_API_URL` if needed.

## Notes & trade-offs
- Simple UI with polished colors; not using Tailwind to keep the setup simple.
- First registered user becomes admin for convenience.
- Production readiness (validation, rate-limiting, tests, deployment infra) omitted due to time.

Good luck and feel free to ask for enhancements: Docker, tests, more visuals, or deployment steps.
