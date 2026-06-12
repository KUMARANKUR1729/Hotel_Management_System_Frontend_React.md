import { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';
import {
  mockDashboardStats,
  mockOccupancyTrend,
  mockRevenueTrend,
  mockBookings,
} from '@/api/mockData';
import type { DashboardStats, OccupancyTrend, RevenueTrend, Booking } from '@/types';

const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
};

const DashboardPage = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [occupancy, setOccupancy] = useState<OccupancyTrend[]>([]);
  const [revenue, setRevenue] = useState<RevenueTrend[]>([]);
  const [todayArrivals, setTodayArrivals] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API loading
    const timer = setTimeout(() => {
      setStats(mockDashboardStats);
      setOccupancy(mockOccupancyTrend);
      setRevenue(mockRevenueTrend);
      setTodayArrivals(mockBookings.filter((b) => b.status === 'confirmed'));
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <button className="btn-primary text-sm">+ New Reservation</button>
      </div>

      {/* KPI Cards */}
      {stats && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard label="Occupancy Rate" value={`${stats.occupancyRate}%`} icon="🏠" trend="+5%" color="blue" />
          <KPICard label="Arrivals Today" value={String(stats.arrivalsToday)} icon="📥" color="green" />
          <KPICard label="Today's Revenue" value={formatCurrency(stats.todayRevenue)} icon="💰" color="emerald" />
          <KPICard label="Available Rooms" value={String(stats.availableRooms)} icon="🔑" color="purple" />
          <KPICard label="In-House Guests" value={String(stats.inHouseGuests)} icon="👤" color="orange" />
          <KPICard label="Departures Today" value={String(stats.departuresToday)} icon="📤" color="red" />
          <KPICard label="Pending Payments" value={formatCurrency(stats.pendingPayments)} icon="⏳" color="yellow" />
          <KPICard label="Total Rooms" value="10" icon="🏨" color="gray" />
        </div>
      )}

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Occupancy Trend */}
        <div className="card p-6">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Occupancy Trend (7 days)
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={occupancy}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" tick={{ fontSize: 11 }} tickFormatter={(d) => d.slice(5)} />
              <YAxis tick={{ fontSize: 11 }} unit="%" />
              <Tooltip formatter={(value: number) => [`${value}%`, 'Occupancy']} />
              <Line type="monotone" dataKey="rate" stroke="#2563eb" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue Trend */}
        <div className="card p-6">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Revenue Trend (7 days)
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={revenue}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" tick={{ fontSize: 11 }} tickFormatter={(d) => d.slice(5)} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
              <Tooltip formatter={(value: number) => [formatCurrency(value), 'Revenue']} />
              <Bar dataKey="amount" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Today's Arrivals */}
      <div className="card p-6">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Upcoming Arrivals
        </h3>
        {todayArrivals.length === 0 ? (
          <p className="text-sm text-gray-500 dark:text-gray-400 py-4 text-center">
            No upcoming arrivals today.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-2 px-3 font-medium text-gray-500 dark:text-gray-400">Guest</th>
                  <th className="text-left py-2 px-3 font-medium text-gray-500 dark:text-gray-400">Room</th>
                  <th className="text-left py-2 px-3 font-medium text-gray-500 dark:text-gray-400">Check-in</th>
                  <th className="text-left py-2 px-3 font-medium text-gray-500 dark:text-gray-400">Status</th>
                </tr>
              </thead>
              <tbody>
                {todayArrivals.map((booking) => (
                  <tr key={booking.id} className="border-b border-gray-100 dark:border-gray-700/50">
                    <td className="py-2.5 px-3 font-medium text-gray-900 dark:text-gray-100">
                      {booking.guestName}
                    </td>
                    <td className="py-2.5 px-3 text-gray-600 dark:text-gray-300">{booking.roomNumber}</td>
                    <td className="py-2.5 px-3 text-gray-600 dark:text-gray-300">{booking.checkIn}</td>
                    <td className="py-2.5 px-3">
                      <StatusBadge status={booking.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

// ============ Sub-components ============

interface KPICardProps {
  label: string;
  value: string;
  icon: string;
  trend?: string;
  color: string;
}

const KPICard = ({ label, value, icon, trend }: KPICardProps) => (
  <div className="card p-4 flex items-center gap-4">
    <div className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-lg">
      {icon}
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{label}</p>
      <p className="text-lg font-bold text-gray-900 dark:text-white">{value}</p>
    </div>
    {trend && <span className="text-xs font-medium text-green-600">{trend}</span>}
  </div>
);

const StatusBadge = ({ status }: { status: string }) => {
  const styles: Record<string, string> = {
    confirmed: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    'checked-in': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  };
  return (
    <span className={`px-2 py-0.5 text-xs font-medium rounded-full capitalize ${styles[status] || 'bg-gray-100 text-gray-700'}`}>
      {status.replace('-', ' ')}
    </span>
  );
};

const DashboardSkeleton = () => (
  <div className="space-y-6 animate-pulse">
    <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-48" />
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="card p-4 h-20" />
      ))}
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="card p-6 h-72" />
      <div className="card p-6 h-72" />
    </div>
  </div>
);

export default DashboardPage;
