import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from '@/components/Layout';
import ProtectedRoute from '@/components/ProtectedRoute';
import NotFoundPage from '@/components/NotFoundPage';
import ForbiddenPage from '@/components/ForbiddenPage';

// Lazy-loaded feature pages (route-based code splitting)
const LoginPage = lazy(() => import('@/features/auth/LoginPage'));
const DashboardPage = lazy(() => import('@/features/dashboard/DashboardPage'));
const RoomsPage = lazy(() => import('@/features/rooms/RoomsPage'));
const BookingsPage = lazy(() => import('@/features/bookings/BookingsPage'));
const FrontDeskPage = lazy(() => import('@/features/frontdesk/FrontDeskPage'));
const GuestsPage = lazy(() => import('@/features/guests/GuestsPage'));
const HousekeepingPage = lazy(() => import('@/features/housekeeping/HousekeepingPage'));
const BillingPage = lazy(() => import('@/features/billing/BillingPage'));
const ReportsPage = lazy(() => import('@/features/reports/ReportsPage'));
const SettingsPage = lazy(() => import('@/features/settings/SettingsPage'));

const PageLoader = () => (
  <div className="flex items-center justify-center h-64">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600" />
  </div>
);

const App = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/403" element={<ForbiddenPage />} />

        {/* Protected routes with layout */}
        <Route
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/rooms" element={<RoomsPage />} />
          <Route path="/bookings" element={<BookingsPage />} />
          <Route path="/front-desk" element={<FrontDeskPage />} />
          <Route path="/guests" element={<GuestsPage />} />
          <Route
            path="/housekeeping"
            element={
              <ProtectedRoute allowedRoles={['admin', 'manager', 'housekeeping']}>
                <HousekeepingPage />
              </ProtectedRoute>
            }
          />
          <Route path="/billing" element={<BillingPage />} />
          <Route
            path="/reports"
            element={
              <ProtectedRoute allowedRoles={['admin', 'manager', 'accountant']}>
                <ReportsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <SettingsPage />
              </ProtectedRoute>
            }
          />
        </Route>

        {/* Redirects */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
};

export default App;
