const SettingsPage = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Hotel Profile */}
        <div className="card p-6">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">Hotel Profile</h2>
          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium text-gray-500 dark:text-gray-400">Hotel Name</label>
              <input className="input-field mt-1" defaultValue="Grand Palace Hotel" />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500 dark:text-gray-400">Address</label>
              <input className="input-field mt-1" defaultValue="123 Main Street, Mumbai" />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500 dark:text-gray-400">Contact</label>
              <input className="input-field mt-1" defaultValue="+91-22-12345678" />
            </div>
            <button className="btn-primary text-xs w-full mt-2">Save Profile</button>
          </div>
        </div>

        {/* Operations */}
        <div className="card p-6">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">Operations</h2>
          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium text-gray-500 dark:text-gray-400">Check-in Time</label>
              <input className="input-field mt-1" type="time" defaultValue="14:00" />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500 dark:text-gray-400">Check-out Time</label>
              <input className="input-field mt-1" type="time" defaultValue="11:00" />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500 dark:text-gray-400">Currency</label>
              <select className="input-field mt-1">
                <option value="INR">₹ INR</option>
                <option value="USD">$ USD</option>
                <option value="EUR">€ EUR</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500 dark:text-gray-400">Timezone</label>
              <select className="input-field mt-1">
                <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                <option value="UTC">UTC</option>
              </select>
            </div>
            <button className="btn-primary text-xs w-full mt-2">Save Settings</button>
          </div>
        </div>

        {/* Staff Management */}
        <div className="card p-6">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">Staff</h2>
          <div className="space-y-3">
            {[
              { name: 'John Admin', role: 'Admin', status: 'Active' },
              { name: 'Sarah Manager', role: 'Manager', status: 'Active' },
              { name: 'Mike Reception', role: 'Receptionist', status: 'Active' },
              { name: 'Lisa HK', role: 'Housekeeping', status: 'Active' },
            ].map((staff) => (
              <div key={staff.name} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{staff.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{staff.role}</p>
                </div>
                <span className="text-xs text-green-600 dark:text-green-400">{staff.status}</span>
              </div>
            ))}
            <button className="btn-secondary text-xs w-full mt-2">+ Invite Staff</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
