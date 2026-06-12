import { useState } from 'react';
import { mockRooms } from '@/api/mockData';
import type { Room, RoomStatus } from '@/types';

const housekeepingStatuses: RoomStatus[] = ['dirty', 'cleaning', 'available', 'occupied'];

const statusConfig: Record<string, { label: string; color: string; icon: string }> = {
  dirty: { label: 'Needs Cleaning', color: 'bg-yellow-100 border-yellow-300 dark:bg-yellow-900/20 dark:border-yellow-700', icon: '🟡' },
  cleaning: { label: 'Cleaning', color: 'bg-orange-100 border-orange-300 dark:bg-orange-900/20 dark:border-orange-700', icon: '🟠' },
  available: { label: 'Clean', color: 'bg-green-100 border-green-300 dark:bg-green-900/20 dark:border-green-700', icon: '🟢' },
  occupied: { label: 'Occupied', color: 'bg-blue-100 border-blue-300 dark:bg-blue-900/20 dark:border-blue-700', icon: '🔵' },
};

const HousekeepingPage = () => {
  const [rooms, setRooms] = useState<Room[]>(mockRooms);

  const updateRoomStatus = (roomId: string, newStatus: RoomStatus) => {
    setRooms((prev) =>
      prev.map((r) => (r.id === roomId ? { ...r, status: newStatus } : r))
    );
  };

  const floors = [...new Set(rooms.map((r) => r.floor))].sort();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Housekeeping Board</h1>
        <div className="flex items-center gap-3">
          {Object.entries(statusConfig).map(([key, cfg]) => (
            <span key={key} className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400">
              {cfg.icon} {cfg.label}
            </span>
          ))}
        </div>
      </div>

      {/* Floor-based board */}
      {floors.map((floor) => {
        const floorRooms = rooms.filter((r) => r.floor === floor && housekeepingStatuses.includes(r.status));
        return (
          <div key={floor} className="space-y-3">
            <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Floor {floor} ({floorRooms.length} rooms)
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {floorRooms.map((room) => {
                const cfg = statusConfig[room.status] || statusConfig['occupied'];
                return (
                  <div
                    key={room.id}
                    className={`p-4 rounded-xl border-2 ${cfg.color} transition-colors`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-lg font-bold text-gray-900 dark:text-white">
                        {room.number}
                      </span>
                      <span className="text-sm">{cfg.icon}</span>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">{room.typeName}</p>

                    {/* Quick status change for dirty/cleaning rooms */}
                    {room.status === 'dirty' && (
                      <button
                        onClick={() => updateRoomStatus(room.id, 'cleaning')}
                        className="w-full px-2 py-1.5 text-xs font-medium bg-orange-500 text-white rounded-md hover:bg-orange-600 transition-colors"
                      >
                        Start Cleaning
                      </button>
                    )}
                    {room.status === 'cleaning' && (
                      <button
                        onClick={() => updateRoomStatus(room.id, 'available')}
                        className="w-full px-2 py-1.5 text-xs font-medium bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors"
                      >
                        Mark Clean
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default HousekeepingPage;
