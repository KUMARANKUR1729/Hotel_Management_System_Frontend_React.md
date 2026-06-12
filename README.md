# Hotel Management System — Full Stack

A complete Hotel Management System with React frontend and NestJS + PostgreSQL backend.

## Project Structure

```
hotel-management-fullstack/
├── frontend/          # React 18 + TypeScript + Vite + Tailwind CSS
├── backend/           # NestJS + Prisma + PostgreSQL + Redis
├── docker-compose.yml # Infrastructure (PostgreSQL, Redis, MinIO, MailHog)
└── README.md
```

## Quick Start (Full Stack)

### 1. Start infrastructure

```bash
docker-compose up -d
```

This starts: PostgreSQL (5432), Redis (6379), MinIO (9000/9001), MailHog (1025/8025)

### 2. Setup Backend

```bash
cd backend
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run db:seed
npm run start:dev
```

Backend API: **http://localhost:8080**
Swagger Docs: **http://localhost:8080/api/docs**

### 3. Setup Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend App: **http://localhost:3000**

### 4. Open in browser

Navigate to **http://localhost:3000** and login with:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@hotel.com | password123 |
| Manager | manager@hotel.com | password123 |
| Receptionist | reception@hotel.com | password123 |
| Housekeeping | housekeeping@hotel.com | password123 |
| Accountant | accounts@hotel.com | password123 |

## Frontend Only (No Backend Required)

The frontend works standalone with mock data:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3000 → Login: admin@hotel.com / password123

## Tech Stack

### Frontend
| Technology | Purpose |
|-----------|---------|
| React 18 | UI Framework |
| TypeScript | Type safety |
| Vite | Build tool |
| React Router 6 | Client routing |
| Redux Toolkit | Global state (auth) |
| TanStack Query | Server state |
| React Hook Form + Zod | Forms & validation |
| Tailwind CSS | Styling |
| Recharts | Dashboard charts |
| Axios | HTTP client |
| react-hot-toast | Notifications |

### Backend
| Technology | Purpose |
|-----------|---------|
| NestJS 10 | API Framework |
| TypeScript | Type safety |
| Prisma 5 | ORM + Migrations |
| PostgreSQL 16 | Database |
| Redis 7 | Cache, sessions, rate limiting |
| JWT + Argon2 | Authentication |
| Swagger | API documentation |
| Docker | Infrastructure |

## Modules

| Module | Frontend | Backend API |
|--------|----------|-------------|
| Auth | Login, logout, session | `/api/v1/auth` |
| Dashboard | KPIs, charts, quick actions | Aggregated from other endpoints |
| Rooms | Grid/list view, status management | `/api/v1/rooms`, `/api/v1/room-types` |
| Bookings | Table, search, filters | `/api/v1/bookings` |
| Front Desk | Check-in/out flows | `/api/v1/front-desk` |
| Guests | Directory, profiles, history | `/api/v1/guests` |
| Housekeeping | Task board, maintenance | `/api/v1/housekeeping` |
| Billing | Folios, payments, invoices | `/api/v1/folios` |
| Reports | Occupancy, revenue, sources | `/api/v1/reports` |
| Settings | Hotel config, staff, audit | `/api/v1/settings` |

## Key Features

- **Role-based access control** — 5 roles with different permissions
- **Double-booking prevention** — PostgreSQL exclusion constraint
- **JWT auth with refresh token rotation** — account lockout after 5 failures
- **Optimistic locking** — version column prevents stale writes (409 Conflict)
- **Dark mode** — system preference + manual toggle
- **Responsive** — desktop-first, tablet-usable
- **Code splitting** — lazy-loaded routes for performance
- **Swagger API docs** — auto-generated from decorators

## Environment Variables

### Frontend (`frontend/.env`)
```env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_APP_NAME=Hotel Management System
```

### Backend (`backend/.env`)
```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/hotel_management
REDIS_URL=redis://localhost:6379
JWT_ACCESS_SECRET=your-secret-here
JWT_REFRESH_SECRET=your-refresh-secret-here
PORT=8080
FRONTEND_URL=http://localhost:3000
```

See `backend/.env.example` for full list.

## Database Schema

Complete PostgreSQL schema in `backend/prisma/schema.prisma`:
- Users, Refresh Tokens, Password Resets
- Room Types, Rooms (with status machine)
- Guests (encrypted IDs, tags, merge)
- Bookings, Booking Rooms (exclusion constraint)
- Rate Overrides, Inventory Blocks
- Folios, Folio Items, Payments, Invoices
- Housekeeping Tasks, Maintenance Requests
- Hotel Settings, Audit Logs

## Scripts

### Frontend
```bash
npm run dev       # Start dev server
npm run build     # Production build
npm run preview   # Preview production build
```

### Backend
```bash
npm run start:dev    # Start with hot reload
npm run build        # Compile TypeScript
npm run db:seed      # Seed demo data
npm run db:studio    # Open Prisma Studio
npm run db:migrate   # Run migrations
```
