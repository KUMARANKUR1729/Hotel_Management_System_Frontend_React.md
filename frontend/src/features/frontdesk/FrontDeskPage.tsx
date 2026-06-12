import { mockBookings } from '@/api/mockData';

const formatCurrency = (amount: number): string =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

const FrontDeskPage = () => {
  const todayArrivals = mockBookings.filter((b) => b.status === 'confirmed');
  const checkedIn = mockBookings.filter((b) => b.status === 'checked-in');

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Front Desk</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Arrivals */}
        <div className="card p-6">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
            📥 Expected Arrivals
            <span className="ml-auto text-xs bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 px-2 py-0.5 rounded-full">
              {todayArrivals.length}
            </span>
          </h2>
          {todayArrivals.length === 0 ? (
            <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-6">No arrivals pending</p>
          ) : (
            <div className="space-y-3">
              {todayArrivals.map((booking) => (
                <div
                  key={booking.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-700"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{booking.guestName}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Room {booking.roomNumber} • {booking.checkIn} → {booking.checkOut}
                    </p>
                  </div>
                  <button className="px-3 py-1.5 text-xs font-medium bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
                    Check In
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Currently Checked-in */}
        <div className="card p-6">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
            🏨 In-House Guests
            <span className="ml-auto text-xs bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 px-2 py-0.5 rounded-full">
              {checkedIn.length}
            </span>
          </h2>
          {checkedIn.length === 0 ? (
            <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-6">No guests currently in-house</p>
          ) : (
            <div className="space-y-3">
              {checkedIn.map((booking) => (
                <div
                  key={booking.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-700"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{booking.guestName}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Room {booking.roomNumber} • Checkout: {booking.checkOut} • Balance: {formatCurrency(booking.totalAmount - booking.paidAmount)}
                    </p>
                  </div>
                  <button className="px-3 py-1.5 text-xs font-medium bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors">
                    Check Out
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FrontDeskPage;
