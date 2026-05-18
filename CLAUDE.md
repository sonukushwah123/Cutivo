# CUTIVO — Salon Booking Platform

Full-stack salon booking platform: customers discover salons, book seats/time slots,
leave reviews; salon owners manage seats, availability, services, offers; admins
verify vendors and moderate content.

## Repo layout
- `backend/` — Node.js + Express REST API, SQL Server (MSSQL)
- `frontend/` — Next.js (React) customer + vendor + admin web app

## Tech stack
- Backend: Node.js, Express, SQL Server via `mssql`, JWT auth, bcrypt
- DB auth: `DB_AUTH` env — `windows` uses `mssql/msnodesqlv8` (Windows
  Authentication), `sql` uses the default tedious driver with user/password.
- DB access: `src/config/db.js` exposes a `query(text, params)` helper that maps
  positional `$1` placeholders to MSSQL named params (`@p1`) and returns
  `{ rows, rowCount }`. Schema is T-SQL in `src/db/schema.sql`.
- Frontend: Next.js, React, Tailwind CSS
- Payments: Razorpay (Phase 1)
- Notifications: email/SMS (Phase 2)

## User roles
Customer, Salon Owner (Vendor), Staff (optional), Admin. Role-based access control.

## Core domain (Phase 1 MVP)
Auth, salon listing/search, salon detail, booking (service → staff → date/time →
seat → payment), reviews & ratings, basic admin panel.

## Key tables
users, salons, services, staff, stations, bookings, payments, reviews,
salon_hours, holidays, offers, videos, messages, complaints.
See full schema and roadmap in the project plan.

## Conventions
- API routes under `/api`, vendor under `/api/vendor`, admin under `/api/admin`.
- JWT access token (15-30 min) + refresh token.
- Never store raw card data — Razorpay handles payment details.
- T-SQL specifics: `IDENTITY` PKs, `OUTPUT INSERTED.*` instead of `RETURNING`,
  `SELECT TOP n` instead of `LIMIT`, `SYSUTCDATETIME()` for timestamps.
