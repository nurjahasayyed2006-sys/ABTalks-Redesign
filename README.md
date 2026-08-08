# ABTalks — Hackathon Ready

ABTalks is a 60-day builder platform for college students: daily missions, XP, streaks, badges, leaderboard and Builder Coach.

## Run it

### 1. Open the project
Open this folder in VS Code.

### 2. Install dependencies
```bash
npm install
```

### 3. Start the backend
Terminal 1:
```bash
npm run server
```
You should see:
`ABTalks backend running on http://localhost:5000`

### 4. Start the frontend
Terminal 2:
```bash
npm run dev
```
Open:
`http://localhost:5173`

## First login

If your old account is not present in `backend/data/db.json`, use **Create account** on `/signup`. Signup automatically logs you in and stores the JWT.

The browser stores:
- `token` — JWT used for protected API requests
- `user` — basic profile information

## Backend API

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/dashboard`
- `GET /api/missions/current`
- `POST /api/missions/:day/step`
- `POST /api/missions/:day/complete`
- `GET /api/leaderboard`

Protected routes require:
`Authorization: Bearer <JWT>`

## Important

The project uses a local JSON database for the hackathon demo, so no Supabase/database server is required.

For deployment, replace the JSON store and default JWT secret with a production database and secret.


## Hackathon Route Map

```text
/
/dashboard
/day/12
```

## Judging mode

The three required routes are available with deterministic demo data and do not require login. This is intentional because authentication and a production database are out of scope for the ABTalks redesign brief. The included Express backend remains available as supporting functionality for development.

## Run locally

```bash
npm install
npm run dev
```

Optional backend:

```bash
npm run server
```

## Deployment

The project includes `vercel.json` for SPA route fallback. Deploy the repository as a Vite project and use the generated public URL in the submission.

## AI Usage Log

See `PROMPTS.md`.
