import { NavLink } from 'react-router-dom';
import { useAppSelector } from '@/app/hooks';
import type { UserRole } from '@/types';

interface NavItem {
  path: string;
  label: string;
  icon: string;
  roles: UserRole[];
}

const navItems: NavItem[] = [
  { path: '/dashboard', label: 'Dashboard', icon: '📊', roles: ['admin', 'manager', 'receptionist', 'accountant'] },
  { path: '/rooms', label: 'Rooms', icon: '🏨', roles: ['admin', 'manager', 'receptionist'] },
  { path: '/bookings', label: 'Bookings', icon: '📅', roles: ['admin', 'manager', 'receptionist'] },
  { path: '/front-desk', label: 'Front Desk', icon: '🛎️', roles: ['admin', 'manager', 'receptionist'] },
  { path: '/guests', label: 'Guests', icon: '👤', roles: ['admin', 'manager', 'receptionist'] },
  { path: '/housekeeping', label: 'Housekeeping', icon: '🧹', roles: ['admin', 'manager', 'housekeeping'] },
  { path: '/billing', label: 'Billing', icon: '💰', roles: ['admin', 'manager', 'receptionist', 'accountant'] },
  { path: '/reports', label: 'Reports', icon: '📈', roles: ['admin', 'manager', 'accountant'] },
  { path: '/settings', label: 'Settings', icon: '⚙️', roles: ['admin'] },
];

const Sidebar = () => {
  const user = useAppSelector((state) => state.auth.user);
  const userRole = user?.role || 'receptionist';

  const visibleItems = navItems.filter((item) => item.roles.includes(userRole));

  return (
    <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 min-h-screen flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <h1 className="text-xl font-bold text-primary-600 dark:text-primary-400">🏨 HMS</h1>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Hotel Management</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4" aria-label="Main navigation">
        <ul className="flex flex-col gap-1">
          {visibleItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150
                  ${
                    isActive
                      ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400'
                      : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
                  }`
                }
              >
                <span aria-hidden="true">{item.icon}</span>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* User Info */}
      {user && (
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
              <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
                {user.name.charAt(0)}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                {user.name}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{user.role}</p>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
