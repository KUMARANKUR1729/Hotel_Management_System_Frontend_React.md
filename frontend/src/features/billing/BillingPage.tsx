import { mockBookings } from '@/api/mockData';

const formatCurrency = (amount: number): string =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

const BillingPage = () => {
  const bookingsWithBalance = mockBookings.filter((b) => b.totalAmount - b.paidAmount > 0);
  const totalRevenue = mockBookings.reduce((sum, b) => sum + b.paidAmount, 0);
  const totalPending = mockBookings.reduce((sum, b) => sum + (b.totalAmount - b.paidAmount), 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Billing & Payments</h1>
        <button className="btn-primary text-sm">Generate Invoice</button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card p-5">
          <p className="text-xs text-gray-500 dark:text-gray-400">Total Collected</p>
          <p className="text-2xl font-bold text-green-600 dark:text-green-400 mt-1">{formatCurrency(totalRevenue)}</p>
        </div>
        <div className="card p-5">
          <p className="text-xs text-gray-500 dark:text-gray-400">Pending Payments</p>
          <p className="text-2xl font-bold text-red-600 dark:text-red-400 mt-1">{formatCurrency(totalPending)}</p>
        </div>
        <div className="card p-5">
          <p className="text-xs text-gray-500 dark:text-gray-400">Invoices Pending</p>
          <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400 mt-1">{bookingsWithBalance.length}</p>
        </div>
      </div>

      {/* Pending Payments Table */}
      <div className="card overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Outstanding Balances</h2>
        </div>
        {bookingsWithBalance.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-gray-500 dark:text-gray-400">All payments are settled ✓</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Booking</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Guest</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Total</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Paid</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Balance</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookingsWithBalance.map((booking) => (
                  <tr key={booking.id} className="border-b border-gray-100 dark:border-gray-700/50">
                    <td className="py-3 px-4 font-mono text-xs text-primary-600">{booking.id}</td>
                    <td className="py-3 px-4 font-medium text-gray-900 dark:text-white">{booking.guestName}</td>
                    <td className="py-3 px-4 text-right text-gray-600 dark:text-gray-300">{formatCurrency(booking.totalAmount)}</td>
                    <td className="py-3 px-4 text-right text-gray-600 dark:text-gray-300">{formatCurrency(booking.paidAmount)}</td>
                    <td className="py-3 px-4 text-right font-semibold text-red-600 dark:text-red-400">
                      {formatCurrency(booking.totalAmount - booking.paidAmount)}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button className="text-xs font-medium text-primary-600 hover:text-primary-700">
                        Collect Payment
                      </button>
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

export default BillingPage;
