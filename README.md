# Sturdy Alliance Website

Corporate website for **Sturdy Alliance Consultant** — IT staffing, C2C/W2 recruitment, permanent hiring, and bench marketing across the USA, UK, Canada, and Gulf markets.

## Structure

```text
sturdy/
  frontend/   React + Vite + Tailwind
  backend/    Express API + Prisma + PostgreSQL
```

## Stack

- Frontend: React, Vite, TypeScript, Tailwind CSS, React Router
- Backend: Express, PostgreSQL, Prisma ORM

## Setup

1. Ensure PostgreSQL is running locally.
2. Create the database (if needed):

```bash
createdb -U postgres sturdy_alliance
```

3. Copy environment variables:

```bash
cp backend/.env.example backend/.env
```

4. Install dependencies and prepare the database:

```bash
npm install
npm run db:migrate
npm run db:seed
```

5. Start both apps:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). The API runs on port 4000.

## Useful scripts

- `npm run dev` — start frontend and backend together
- `npm run build` — production frontend build
- `npm run start` — production API (serves `frontend/dist`)
- `npm run db:migrate` — run Prisma migrations
- `npm run db:seed` — seed testimonials, success stories, and jobs
- `npm run db:studio` — open Prisma Studio

You can also run each package on its own:

```bash
npm run dev -w sturdy-frontend
npm run dev -w sturdy-backend
```

## Production / hosting (Hostinger VPS, isolated)

Deploy on your existing Ubuntu VPS with Docker so other sites are untouched:

- App + Postgres run in Docker (`docker-compose.yml`)
- Containers bind to `127.0.0.1` only
- A dedicated nginx vhost for `sturdyalliance.com` proxies to the app
- No changes to other nginx site files

```bash
# On the VPS after project files are in /opt/sturdy
sudo bash deploy/install-on-vps.sh
```

Then point the `sturdyalliance.com` **A** record to the VPS IP (`69.62.80.160`).

Health check: `GET /api/health`.

## Contact

- Phone: +1 861-384-1392
- Email: info@sturdyalliance.com
- Address: 383 Harvard St, Cambridge, MA 02138, USA
