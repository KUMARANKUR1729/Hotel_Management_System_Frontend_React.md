import { useState, useMemo } from 'react';
import { mockRooms } from '@/api/mockData';
import type { Room, RoomStatus } from '@/types';

const statusColors: Record<RoomStatus, string> = {
  available: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  occupied: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  reserved: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  dirty: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  cleaning: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  'out-of-order': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  'out-of-service': 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-400',
};

const statusLabels: Record<RoomStatus, string> = {
  available: 'Available',
  occupied: 'Occupied',
  reserved: 'Reserved',
  dirty: 'Dirty',
  cleaning: 'Cleaning',
  'out-of-order': 'Out of Order',
  'out-of-service': 'Out of Service',
};

type ViewMode = 'grid' | 'list';

const RoomsPage = () => {
  const [rooms] = useState<Room[]>(mockRooms);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<RoomStatus | 'all'>('all');
  const [filterFloor, setFilterFloor] = useState<number | 'all'>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  const floors = useMemo(() => [...new Set(rooms.map((r) => r.floor))].sort(), [rooms]);

  const filteredRooms = useMemo(() => {
    return rooms.filter((room) => {
      const matchesSearch = room.number.includes(searchQuery) || room.typeName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = filterStatus === 'all' || room.status === filterStatus;
      const matchesFloor = filterFloor === 'all' || room.floor === filterFloor;
      return matchesSearch && matchesStatus && matchesFloor;
    });
  }, [rooms, searchQuery, filterStatus, filterFloor]);

  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = { all: rooms.length };
    rooms.forEach((r) => { counts[r.status] = (counts[r.status] || 0) + 1; });
    return counts;
  }, [rooms]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Room Management</h1>
        <button className="btn-primary text-sm">+ Add Room</button>
      </div>

      {/* Status Summary */}
      <div className="flex flex-wrap gap-2">
        {(['all', 'available', 'occupied', 'reserved', 'dirty', 'cleaning', 'out-of-order'] as const).map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
              filterStatus === status
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300'
            }`}
            aria-pressed={filterStatus === status}
          >
            {status === 'all' ? 'All' : statusLabels[status]} ({statusCounts[status] || 0})
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by room number or type..."
          className="input-field flex-1 max-w-xs"
          aria-label="Search rooms"
        />
        <select
          value={filterFloor === 'all' ? 'all' : String(filterFloor)}
          onChange={(e) => setFilterFloor(e.target.value === 'all' ? 'all' : Number(e.target.value))}
          className="input-field w-36"
          aria-label="Filter by floor"
        >
          <option value="all">All Floors</option>
          {floors.map((f) => (
            <option key={f} value={f}>Floor {f}</option>
          ))}
        </select>
        <div className="flex border border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden">
          <button
            onClick={() => setViewMode('grid')}
            className={`px-3 py-2 text-xs font-medium ${viewMode === 'grid' ? 'bg-primary-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300'}`}
            aria-label="Grid view"
            aria-pressed={viewMode === 'grid'}
          >
            Grid
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`px-3 py-2 text-xs font-medium ${viewMode === 'list' ? 'bg-primary-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300'}`}
            aria-label="List view"
            aria-pressed={viewMode === 'list'}
          >
            List
          </button>
        </div>
      </div>

      {/* Room Display */}
      {filteredRooms.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-gray-500 dark:text-gray-400">No rooms match your filters.</p>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredRooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      ) : (
        <RoomTable rooms={filteredRooms} />
      )}
    </div>
  );
};

// ============ Sub-components ============

const RoomCard = ({ room }: { room: Room }) => (
  <div className="card p-4 hover:shadow-md transition-shadow cursor-pointer">
    <div className="flex items-center justify-between mb-2">
      <span className="text-lg font-bold text-gray-900 dark:text-white">{room.number}</span>
      <span className="text-xs text-gray-500 dark:text-gray-400">F{room.floor}</span>
    </div>
    <p className="text-xs text-gray-600 dark:text-gray-300 mb-2">{room.typeName}</p>
    <span className={`inline-block px-2 py-0.5 text-xs font-medium rounded-full ${statusColors[room.status]}`}>
      {statusLabels[room.status]}
    </span>
    <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
      ₹{room.basePrice.toLocaleString()}/night
    </p>
  </div>
);

const RoomTable = ({ rooms }: { rooms: Room[] }) => (
  <div className="card overflow-hidden">
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
            <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Room</th>
            <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Floor</th>
            <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Type</th>
            <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Status</th>
            <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Capacity</th>
            <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Rate</th>
          </tr>
        </thead>
        <tbody>
          {rooms.map((room) => (
            <tr key={room.id} className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-700/30">
              <td className="py-3 px-4 font-semibold text-gray-900 dark:text-white">{room.number}</td>
              <td className="py-3 px-4 text-gray-600 dark:text-gray-300">Floor {room.floor}</td>
              <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{room.typeName}</td>
              <td className="py-3 px-4">
                <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${statusColors[room.status]}`}>
                  {statusLabels[room.status]}
                </span>
              </td>
              <td className="py-3 px-4 text-gray-600 dark:text-gray-300">
                {room.capacity.adults}A + {room.capacity.children}C
              </td>
              <td className="py-3 px-4 text-gray-900 dark:text-white font-medium">
                ₹{room.basePrice.toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default RoomsPage;
