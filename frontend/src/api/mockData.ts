/**
 * Mock data for development without a backend.
 * This simulates API responses for all modules.
 */

import type {
  User,
  Room,
  RoomType,
  Booking,
  Guest,
  DashboardStats,
  OccupancyTrend,
  RevenueTrend,
} from '@/types';

export const mockUser: User = {
  id: '1',
  email: 'admin@hotel.com',
  name: 'John Admin',
  role: 'admin',
  isActive: true,
};

export const mockRoomTypes: RoomType[] = [
  {
    id: 'rt-1',
    name: 'Standard',
    description: 'Comfortable room with essential amenities',
    capacity: { adults: 2, children: 1 },
    baseRate: 3500,
    amenities: ['WiFi', 'AC', 'TV', 'Mini Fridge'],
    photos: [],
  },
  {
    id: 'rt-2',
    name: 'Deluxe',
    description: 'Spacious room with premium furnishings',
    capacity: { adults: 2, children: 2 },
    baseRate: 5500,
    amenities: ['WiFi', 'AC', 'TV', 'Mini Bar', 'Balcony', 'Safe'],
    photos: [],
  },
  {
    id: 'rt-3',
    name: 'Suite',
    description: 'Luxury suite with separate living area',
    capacity: { adults: 3, children: 2 },
    baseRate: 9000,
    amenities: ['WiFi', 'AC', 'TV', 'Mini Bar', 'Balcony', 'Safe', 'Jacuzzi', 'Lounge'],
    photos: [],
  },
];

export const mockRooms: Room[] = [
  { id: 'r-101', number: '101', floor: 1, typeId: 'rt-1', typeName: 'Standard', status: 'available', capacity: { adults: 2, children: 1 }, basePrice: 3500, amenities: ['WiFi', 'AC', 'TV'] },
  { id: 'r-102', number: '102', floor: 1, typeId: 'rt-1', typeName: 'Standard', status: 'occupied', capacity: { adults: 2, children: 1 }, basePrice: 3500, amenities: ['WiFi', 'AC', 'TV'] },
  { id: 'r-103', number: '103', floor: 1, typeId: 'rt-1', typeName: 'Standard', status: 'dirty', capacity: { adults: 2, children: 1 }, basePrice: 3500, amenities: ['WiFi', 'AC', 'TV'] },
  { id: 'r-201', number: '201', floor: 2, typeId: 'rt-2', typeName: 'Deluxe', status: 'available', capacity: { adults: 2, children: 2 }, basePrice: 5500, amenities: ['WiFi', 'AC', 'TV', 'Mini Bar'] },
  { id: 'r-202', number: '202', floor: 2, typeId: 'rt-2', typeName: 'Deluxe', status: 'reserved', capacity: { adults: 2, children: 2 }, basePrice: 5500, amenities: ['WiFi', 'AC', 'TV', 'Mini Bar'] },
  { id: 'r-203', number: '203', floor: 2, typeId: 'rt-2', typeName: 'Deluxe', status: 'available', capacity: { adults: 2, children: 2 }, basePrice: 5500, amenities: ['WiFi', 'AC', 'TV', 'Mini Bar'] },
  { id: 'r-301', number: '301', floor: 3, typeId: 'rt-3', typeName: 'Suite', status: 'occupied', capacity: { adults: 3, children: 2 }, basePrice: 9000, amenities: ['WiFi', 'AC', 'TV', 'Mini Bar', 'Jacuzzi'] },
  { id: 'r-302', number: '302', floor: 3, typeId: 'rt-3', typeName: 'Suite', status: 'out-of-order', capacity: { adults: 3, children: 2 }, basePrice: 9000, amenities: ['WiFi', 'AC', 'TV', 'Mini Bar', 'Jacuzzi'] },
  { id: 'r-104', number: '104', floor: 1, typeId: 'rt-1', typeName: 'Standard', status: 'cleaning', capacity: { adults: 2, children: 1 }, basePrice: 3500, amenities: ['WiFi', 'AC', 'TV'] },
  { id: 'r-204', number: '204', floor: 2, typeId: 'rt-2', typeName: 'Deluxe', status: 'occupied', capacity: { adults: 2, children: 2 }, basePrice: 5500, amenities: ['WiFi', 'AC', 'TV', 'Mini Bar'] },
];

export const mockGuests: Guest[] = [
  { id: 'g-1', firstName: 'Rajesh', lastName: 'Kumar', email: 'rajesh@email.com', phone: '+91-9876543210', idType: 'Aadhaar', idNumber: '****1234', tags: ['VIP'], totalStays: 5, totalSpend: 87500, createdAt: '2024-01-15' },
  { id: 'g-2', firstName: 'Priya', lastName: 'Sharma', email: 'priya.s@email.com', phone: '+91-9988776655', idType: 'Passport', idNumber: '****5678', tags: [], totalStays: 2, totalSpend: 22000, createdAt: '2024-06-10' },
  { id: 'g-3', firstName: 'Michael', lastName: 'Brown', email: 'michael.b@email.com', phone: '+1-555-0123', idType: 'Passport', idNumber: '****9012', tags: ['Corporate'], totalStays: 8, totalSpend: 145000, createdAt: '2023-11-20' },
  { id: 'g-4', firstName: 'Anita', lastName: 'Desai', phone: '+91-8877665544', tags: [], totalStays: 1, totalSpend: 5500, createdAt: '2025-03-01' },
];

export const mockBookings: Booking[] = [
  { id: 'b-1001', guestId: 'g-1', guestName: 'Rajesh Kumar', roomId: 'r-102', roomNumber: '102', checkIn: '2026-06-12', checkOut: '2026-06-14', status: 'checked-in', source: 'website', adults: 2, children: 0, totalAmount: 7000, paidAmount: 7000, createdAt: '2026-06-10' },
  { id: 'b-1002', guestId: 'g-2', guestName: 'Priya Sharma', roomId: 'r-202', roomNumber: '202', checkIn: '2026-06-13', checkOut: '2026-06-15', status: 'confirmed', source: 'phone', adults: 2, children: 1, totalAmount: 11000, paidAmount: 5500, createdAt: '2026-06-08' },
  { id: 'b-1003', guestId: 'g-3', guestName: 'Michael Brown', roomId: 'r-301', roomNumber: '301', checkIn: '2026-06-11', checkOut: '2026-06-16', status: 'checked-in', source: 'ota', adults: 2, children: 0, totalAmount: 45000, paidAmount: 45000, createdAt: '2026-06-01' },
  { id: 'b-1004', guestId: 'g-4', guestName: 'Anita Desai', roomId: 'r-204', roomNumber: '204', checkIn: '2026-06-12', checkOut: '2026-06-13', status: 'checked-in', source: 'walk-in', adults: 1, children: 0, totalAmount: 5500, paidAmount: 5500, createdAt: '2026-06-12' },
  { id: 'b-1005', guestId: 'g-1', guestName: 'Rajesh Kumar', roomId: 'r-201', roomNumber: '201', checkIn: '2026-06-20', checkOut: '2026-06-22', status: 'pending', source: 'website', adults: 2, children: 1, totalAmount: 11000, paidAmount: 0, createdAt: '2026-06-11' },
];

export const mockDashboardStats: DashboardStats = {
  occupancyRate: 45,
  arrivalsToday: 3,
  departuresToday: 2,
  inHouseGuests: 4,
  availableRooms: 4,
  todayRevenue: 24500,
  pendingPayments: 16500,
};

export const mockOccupancyTrend: OccupancyTrend[] = [
  { date: '2026-06-06', rate: 35 },
  { date: '2026-06-07', rate: 40 },
  { date: '2026-06-08', rate: 55 },
  { date: '2026-06-09', rate: 60 },
  { date: '2026-06-10', rate: 50 },
  { date: '2026-06-11', rate: 45 },
  { date: '2026-06-12', rate: 45 },
];

export const mockRevenueTrend: RevenueTrend[] = [
  { date: '2026-06-06', amount: 18000 },
  { date: '2026-06-07', amount: 22000 },
  { date: '2026-06-08', amount: 31000 },
  { date: '2026-06-09', amount: 35500 },
  { date: '2026-06-10', amount: 28000 },
  { date: '2026-06-11', amount: 26000 },
  { date: '2026-06-12', amount: 24500 },
];
