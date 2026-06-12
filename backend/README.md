# Hotel Management System — Backend API

NestJS + PostgreSQL + Redis backend for the Hotel Management System.

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| NestJS 10 | Framework (TypeScript) |
| Prisma 5 | ORM + Migrations |
| PostgreSQL 16 | Database |
| Redis 7 | Caching, sessions, rate limiting |
| JWT + Argon2 | Authentication |
| Swagger | API documentation |
| Docker | Local infrastructure |

## Quick Start

### 1. Start infrastructure

```bash
docker-compose up -d
```

This starts PostgreSQL, Redis, MinIO (S3), and MailHog.

### 2. Install dependencies

```bash
npm install
```

### 3. Setup database

```bash
# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev --name init

# Seed demo data
npm run db:seed
```

### 4. Start the API

```bash
npm run start:dev
```

API runs at **http://localhost:8080**  
Swagger docs at **http://localhost:8080/api/docs**

## Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@hotel.com | password123 |
| Manager | manager@hotel.com | password123 |
| Receptionist | reception@hotel.com | password123 |
| Housekeeping | housekeeping@hotel.com | password123 |
| Accountant | accounts@hotel.com | password123 |

## API Modules

| Module | Base Path | Description |
|--------|-----------|-------------|
| Auth | `/api/v1/auth` | Login, refresh, logout, forgot/reset password |
| Users | `/api/v1/users` | Staff management (Admin) |
| Rooms | `/api/v1/rooms`, `/api/v1/room-types` | Room & type CRUD, status management |
| Bookings | `/api/v1/bookings` | Reservation CRUD, cancel, no-show |
| Front Desk | `/api/v1/front-desk` | Check-in/out, arrivals/departures |
| Guests | `/api/v1/guests` | Guest directory, history, merge |
| Housekeeping | `/api/v1/housekeeping` | Task board, maintenance |
| Billing | `/api/v1/folios` | Charges, payments, invoices |
| Reports | `/api/v1/reports` | Occupancy, revenue, sources |
| Settings | `/api/v1/settings` | Hotel config, audit logs |
| Health | `/api/v1/health` | Liveness & readiness checks |

## Database Schema

Full PostgreSQL schema is defined in `prisma/schema.prisma` including:

- **Users & Auth** — roles, refresh token rotation, account lockout
- **Rooms** — types, photos, status machine, versioning
- **Guests** — encrypted IDs, tags, merge support
- **Bookings** — exclusion constraint prevents double-booking at DB level
- **Folios** — line items, payments, immutable invoices
- **Housekeeping** — tasks, maintenance, lost & found
- **Settings** — hotel config, policies, audit log

## Key Architecture Decisions

- **Exclusion constraint** on `booking_rooms` prevents double-booking at the database level
- **Optimistic locking** via `version` column on bookings/rooms/folios
- **All money as NUMERIC(12,2)** — never floats
- **Stay dates as DATE** (timezone-free) — event timestamps as TIMESTAMPTZ (UTC)
- **Soft deletes** on guests, rooms, room_types, users
- **Audit logging** on all sensitive actions
- **Idempotency keys** on payments and booking creation

## Environment Variables

See `.env.example` for all required configuration.

## Infrastructure URLs (Docker)

| Service | URL |
|---------|-----|
| PostgreSQL | localhost:5432 |
| Redis | localhost:6379 |
| MinIO Console | http://localhost:9001 |
| MailHog UI | http://localhost:8025 |
| API Swagger | http://localhost:8080/api/docs |
