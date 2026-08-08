# ABTalks — AI Usage Log

This file documents the AI-assisted development process used for the ABTalks redesign.

## Project goal

Reimagine ABTalks as a mobile-first 60-day coding challenge for Indian college students. The required experiences are the landing page, student dashboard, and a complete challenge-day screen.

## AI-assisted work

### Product and UX
- Designed a mobile-first ABTalks information architecture around the three required routes: `/`, `/dashboard`, and `/day/12`.
- Developed the builder-focused visual language, 60-day progress model, streaks, XP, badges, leaderboard and mission cards.
- Added a Builder Coach concept to provide contextual project, study, SQL/DBMS, React, resume and internship guidance.
- Added recovery messaging for a missed day so one missed day does not feel like the end of the journey.

### Frontend
- Implemented the ABTalks landing page in React/Vite.
- Implemented the student dashboard with mission, progress, achievements, leaderboard and Builder Coach sections.
- Implemented the Day 12 challenge flow with step-by-step progress.
- Added GitHub repository, GitHub commit and LinkedIn proof-of-work submission fields.
- Added local demo data so the three judging routes work without authentication, as authentication and a production database are explicitly out of scope for the challenge.
- Added mobile responsive behavior for the 390px judging viewport.

### Backend
- Built an Express API with JWT authentication as supporting functionality.
- Added signup/login, protected mission endpoints, XP, streaks, badges and leaderboard persistence using a local JSON data store.
- Kept the backend available for interactive development while the public judging routes use deterministic demo data.

### Reliability and submission
- Added a route fallback for Vercel so direct navigation to `/dashboard` and `/day/12` resolves to the React application.
- Added a route map and deployment notes to the README.

## Important note

The AI Usage Log is maintained as part of the repository so the implementation can be reviewed against the features described above.
