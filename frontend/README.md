# Hotel Management System (HMS) — Frontend

A comprehensive hotel management system built with React 18, TypeScript, and modern tooling.

## Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 18.2.0 | UI Library |
| TypeScript | 5.3.3 | Type safety |
| Vite | 5.0.8 | Build tool |
| React Router | 6.21.1 | Routing |
| Redux Toolkit | 2.0.1 | Global state |
| TanStack Query | 5.12.2 | Server state |
| React Hook Form | 7.48.2 | Form handling |
| Zod | 3.22.4 | Schema validation |
| Tailwind CSS | 3.3.6 | Styling |
| Recharts | 2.10.3 | Charts |
| Axios | 1.6.2 | HTTP client |
| react-hot-toast | 2.4.1 | Notifications |

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@hotel.com | password123 |

## Project Structure

```
src/
├── api/            # Axios instance, mock data
├── app/            # Redux store, typed hooks
├── components/     # Shared UI components (Layout, Sidebar, Header)
├── features/       # Feature modules
│   ├── auth/       # Login, auth slice
│   ├── dashboard/  # KPIs, charts, quick actions
│   ├── rooms/      # Room management (grid/list views)
│   ├── bookings/   # Reservation management
│   ├── frontdesk/  # Check-in/check-out flows
│   ├── guests/     # Guest directory & profiles
│   ├── housekeeping/ # Housekeeping board
│   ├── billing/    # Payments & invoicing
│   ├── reports/    # Report templates
│   └── settings/   # Admin configuration
├── types/          # Shared TypeScript types
├── App.tsx         # Route definitions
├── main.tsx        # App bootstrap
└── index.css       # Tailwind + global styles
```

## Modules Implemented

- **Authentication** — Login with form validation, Caps Lock indicator, double-submit prevention, remember me, demo credentials
- **Dashboard** — KPI cards, occupancy chart, revenue chart, arrivals table, skeleton loading
- **Room Management** — Grid/list view, filters (status/floor/search), color-coded statuses
- **Reservations** — Searchable/filterable booking table, status badges, balance tracking
- **Front Desk** — Today's arrivals with check-in, in-house guests with checkout
- **Guest Directory** — Search, tags (VIP), contact info, spend history
- **Housekeeping** — Floor-based board, status transitions (Dirty → Cleaning → Clean)
- **Billing** — Summary cards, outstanding balances table, collect payment
- **Reports** — Report catalog with icons and descriptions
- **Settings** — Hotel profile, operations config, staff list

## Architecture Decisions

- **Route-based code splitting** with `React.lazy()` — keeps initial bundle small
- **Role-based access control** — routes protected by `ProtectedRoute` component
- **Mock data** — runs standalone without backend; replace `mockData.ts` with real API calls
- **Axios interceptors** — handle token refresh, 401/403/5xx globally
- **Tailwind CSS** — utility-first styling with dark mode support
- **TypeScript strict mode** — zero `any`, full type safety

## Environment Variables

Copy `.env.example` to `.env` and configure:

```env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_APP_NAME=Hotel Management System
VITE_SESSION_TIMEOUT=1800000
```

## Next Steps to Extend

1. Connect to real API (replace mock data with React Query hooks)
2. Add MSW for API mocking in development
3. Implement booking wizard (multi-step form)
4. Add tape chart / calendar view for reservations
5. Implement real-time updates with WebSocket
6. Add i18n translations
7. Add Vitest + React Testing Library tests
8. Implement idle timeout with warning modal
