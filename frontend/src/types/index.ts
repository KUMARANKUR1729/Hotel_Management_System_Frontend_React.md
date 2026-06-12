// ============ User & Auth Types ============

export type UserRole = 'admin' | 'manager' | 'receptionist' | 'housekeeping' | 'accountant';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  isActive: boolean;
}

export interface AuthState {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

// ============ Room Types ============

export type RoomStatus =
  | 'available'
  | 'occupied'
  | 'reserved'
  | 'dirty'
  | 'cleaning'
  | 'out-of-order'
  | 'out-of-service';

export interface RoomType {
  id: string;
  name: string;
  description: string;
  capacity: { adults: number; children: number };
  baseRate: number;
  amenities: string[];
  photos: string[];
}

export interface Room {
  id: string;
  number: string;
  floor: number;
  typeId: string;
  typeName: string;
  status: RoomStatus;
  capacity: { adults: number; children: number };
  basePrice: number;
  amenities: string[];
}

// ============ Booking Types ============

export type BookingStatus =
  | 'pending'
  | 'confirmed'
  | 'checked-in'
  | 'checked-out'
  | 'cancelled'
  | 'no-show';

export type BookingSource = 'walk-in' | 'phone' | 'website' | 'ota';

export interface Booking {
  id: string;
  guestId: string;
  guestName: string;
  roomId: string;
  roomNumber: string;
  checkIn: string; // YYYY-MM-DD
  checkOut: string; // YYYY-MM-DD
  status: BookingStatus;
  source: BookingSource;
  adults: number;
  children: number;
  totalAmount: number;
  paidAmount: number;
  notes?: string;
  createdAt: string;
}

// ============ Guest Types ============

export interface Guest {
  id: string;
  firstName: string;
  lastName: string;
  email?: string;
  phone: string;
  idType?: string;
  idNumber?: string;
  address?: string;
  tags: string[];
  totalStays: number;
  totalSpend: number;
  createdAt: string;
}

// ============ Dashboard Types ============

export interface DashboardStats {
  occupancyRate: number;
  arrivalsToday: number;
  departuresToday: number;
  inHouseGuests: number;
  availableRooms: number;
  todayRevenue: number;
  pendingPayments: number;
}

export interface OccupancyTrend {
  date: string;
  rate: number;
}

export interface RevenueTrend {
  date: string;
  amount: number;
}

// ============ Common Types ============

export interface ApiError {
  message: string;
  code: string;
  field?: string;
  status: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface SelectOption {
  value: string;
  label: string;
}
