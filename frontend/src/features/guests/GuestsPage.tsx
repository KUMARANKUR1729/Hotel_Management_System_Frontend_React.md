import { useState, useMemo } from 'react';
import { mockGuests } from '@/api/mockData';
import type { Guest } from '@/types';

const GuestsPage = () => {
  const [guests] = useState<Guest[]>(mockGuests);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredGuests = useMemo(() => {
    if (!searchQuery) return guests;
    const q = searchQuery.toLowerCase();
    return guests.filter(
      (g) =>
        `${g.firstName} ${g.lastName}`.toLowerCase().includes(q) ||
        g.phone.includes(q) ||
        g.email?.toLowerCase().includes(q)
    );
  }, [guests, searchQuery]);

  const formatCurrency = (amount: number): string =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Guest Directory</h1>
        <button className="btn-primary text-sm">+ Add Guest</button>
      </div>

      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search by name, phone, or email..."
        className="input-field max-w-md"
        aria-label="Search guests"
      />

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Name</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Phone</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Email</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Stays</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Total Spend</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Tags</th>
              </tr>
            </thead>
            <tbody>
              {filteredGuests.map((guest) => (
                <tr key={guest.id} className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-700/30 cursor-pointer">
                  <td className="py-3 px-4 font-medium text-gray-900 dark:text-white">
                    {guest.firstName} {guest.lastName}
                  </td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{guest.phone}</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{guest.email || '—'}</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{guest.totalStays}</td>
                  <td className="py-3 px-4 font-medium text-gray-900 dark:text-white">
                    {formatCurrency(guest.totalSpend)}
                  </td>
                  <td className="py-3 px-4">
                    {guest.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`inline-block px-2 py-0.5 text-xs font-medium rounded-full mr-1 ${
                          tag === 'VIP'
                            ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                            : tag === 'Blacklisted'
                            ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                            : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default GuestsPage;
