const ReportsPage = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Reports</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { title: 'Occupancy Report', icon: '🏠', description: 'Room occupancy rates and trends' },
          { title: 'Revenue Report', icon: '💰', description: 'Daily, monthly, and custom revenue analysis' },
          { title: 'ADR & RevPAR', icon: '📊', description: 'Average daily rate and revenue per room' },
          { title: 'Booking Sources', icon: '📈', description: 'Breakdown by booking channels' },
          { title: 'Guest Demographics', icon: '👥', description: 'Guest origin and repeat visitor stats' },
          { title: 'Housekeeping', icon: '🧹', description: 'Staff productivity and turnaround times' },
          { title: 'Cancellations', icon: '❌', description: 'Cancellation and no-show analysis' },
          { title: 'Tax Report', icon: '🧾', description: 'Tax collected breakdown (GST/CGST/SGST)' },
          { title: 'Financial Summary', icon: '📋', description: 'P&L overview and cash flow' },
        ].map((report) => (
          <div
            key={report.title}
            className="card p-5 hover:shadow-md transition-shadow cursor-pointer group"
          >
            <div className="text-2xl mb-3">{report.icon}</div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              {report.title}
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{report.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReportsPage;
