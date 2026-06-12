import { useState, useMemo } from 'react';
import { mockBookings } from '@/api/mockData';
import type { Booking, BookingStatus } from '@/types';

const statusStyles: Record<BookingStatus, string> = {
  pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  confirmed: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  'checked-in': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  'checked-out': 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-400',
  cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  'no-show': 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
};

const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
};

const BookingsPage = () => {
  const [bookings] = useState<Booking[]>(mockBookings);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<BookingStatus | 'all'>('all');

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const matchesSearch =
        booking.guestName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        booking.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        booking.roomNumber.includes(searchQuery);
      const matchesStatus = filterStatus === 'all' || booking.status === filterStatus;
      return matchesSearch && matchesStatus;
    });
  }, [bookings, searchQuery, filterStatus]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Reservations</h1>
        <button className="btn-primary text-sm">+ New Booking</button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by guest, booking ID, or room..."
          className="input-field flex-1 max-w-md"
          aria-label="Search bookings"
        />
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value as BookingStatus | 'all')}
          className="input-field w-44"
          aria-label="Filter by status"
        >
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="checked-in">Checked-in</option>
          <option value="checked-out">Checked-out</option>
          <option value="cancelled">Cancelled</option>
          <option value="no-show">No-show</option>
        </select>
      </div>

      {/* Bookings Table */}
      {filteredBookings.length === 0 ? (
        <div className="card p-12 text-center">
          <div className="text-4xl mb-3">📅</div>
          <p className="text-gray-500 dark:text-gray-400 font-medium">No bookings found</p>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
            Try adjusting your search or filters
          </p>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Booking ID</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Guest</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Room</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Check-in</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Check-out</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Source</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Total</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Balance</th>
                </tr>
              </thead>
              <tbody>
                {filteredBookings.map((booking) => (
                  <tr
                    key={booking.id}
                    className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-700/30 cursor-pointer"
                  >
                    <td className="py-3 px-4 font-mono text-xs text-primary-600 dark:text-primary-400">
                      {booking.id}
                    </td>
                    <td className="py-3 px-4 font-medium text-gray-900 dark:text-white">
                      {booking.guestName}
                    </td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{booking.roomNumber}</td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{booking.checkIn}</td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{booking.checkOut}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 text-xs font-medium rounded-full capitalize ${statusStyles[booking.status]}`}>
                        {booking.status.replace('-', ' ')}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-300 capitalize">
                      {booking.source}
                    </td>
                    <td className="py-3 px-4 text-right font-medium text-gray-900 dark:text-white">
                      {formatCurrency(booking.totalAmount)}
                    </td>
                    <td className="py-3 px-4 text-right">
                      {booking.totalAmount - booking.paidAmount > 0 ? (
                        <span className="text-red-600 dark:text-red-400 font-medium">
                          {formatCurrency(booking.totalAmount - booking.paidAmount)}
                        </span>
                      ) : (
                        <span className="text-green-600 dark:text-green-400 font-medium">Paid</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Pagination placeholder */}
          <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Showing {filteredBookings.length} of {bookings.length} bookings
            </p>
            <div className="flex gap-1">
              <button className="btn-secondary text-xs px-3 py-1" disabled>Previous</button>
              <button className="btn-secondary text-xs px-3 py-1" disabled>Next</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingsPage;
