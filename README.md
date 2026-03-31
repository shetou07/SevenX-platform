# SevenX Recruitment Backend

Minimal Node.js + Express + MongoDB backend for a recruitment platform.

Quick start:

- Copy `.env.example` to `.env` and fill values.
- Install: `npm install`
- Dev: `npm run dev`
- Start: `npm start`

Folder layout:

- `src/config` — DB and cloudinary setup
- `src/models` — Mongoose models
- `src/controllers` — Route handlers
- `src/routes` — Express routers
- `src/middleware` — Auth, error handling, validators
- `src/services` — File upload, email, recommendations

Endpoints (work in progress):
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/refresh`
- `GET /api/jobs` etc.

See the project spec in the project prompt for full API details.
