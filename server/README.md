# Healthcare Backend

Minimal Express + MongoDB backend for the HealthCare front-end.

Quick start:

1. Copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`.
2. Install dependencies:

```
cd server
npm install
```

3. Run dev server:

```
npm run dev
```

APIs:
- `POST /api/auth/signup` { name, email, password, role }
- `POST /api/auth/login` { email, password }
- `GET /api/appointments` (auth) - list user's appointments
- `POST /api/appointments` (auth) - create appointment { doctor, date, time }

Set the front-end API base to `http://localhost:5000` (or adjust `PORT`).
