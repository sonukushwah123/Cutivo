# Cutivo

Full-stack salon booking platform.

## Structure
- `backend/` — Express + SQL Server (MSSQL) REST API
- `frontend/` — Next.js web app

## Getting started

### Backend
```bash
cd backend
cp .env.example .env       # fill in SQL Server + JWT values
npm install
npm run db:migrate         # creates tables in the cutivo database
npm run dev
```

Create the `cutivo` database in SQL Server before running the migration.

### Frontend
```bash
cd frontend
npm install
npm run dev
```

See [CLAUDE.md](CLAUDE.md) for architecture and the project plan for the full roadmap.
