import { PrismaClient, UserRole, RoomStatus, BookingStatus, BookingSource } from '@prisma/client';
import * as argon2 from 'argon2';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // ============ USERS ============
  const passwordHash = await argon2.hash('password123');

  const admin = await prisma.user.upsert({
    where: { email: 'admin@hotel.com' },
    update: {},
    create: {
      email: 'admin@hotel.com',
      passwordHash,
      fullName: 'John Admin',
      phone: '+91-9999999999',
      role: UserRole.ADMIN,
    },
  });

  const manager = await prisma.user.upsert({
    where: { email: 'manager@hotel.com' },
    update: {},
    create: {
      email: 'manager@hotel.com',
      passwordHash,
      fullName: 'Sarah Manager',
      phone: '+91-9888888888',
      role: UserRole.MANAGER,
    },
  });

  await prisma.user.upsert({
    where: { email: 'reception@hotel.com' },
    update: {},
    create: {
      email: 'reception@hotel.com',
      passwordHash,
      fullName: 'Mike Receptionist',
      phone: '+91-9777777777',
      role: UserRole.RECEPTIONIST,
    },
  });

  await prisma.user.upsert({
    where: { email: 'housekeeping@hotel.com' },
    update: {},
    create: {
      email: 'housekeeping@hotel.com',
      passwordHash,
      fullName: 'Lisa Housekeeping',
      phone: '+91-9666666666',
      role: UserRole.HOUSEKEEPING,
    },
  });

  await prisma.user.upsert({
    where: { email: 'accounts@hotel.com' },
    update: {},
    create: {
      email: 'accounts@hotel.com',
      passwordHash,
      fullName: 'David Accountant',
      phone: '+91-9555555555',
      role: UserRole.ACCOUNTANT,
    },
  });

  // ============ HOTEL SETTINGS ============
  await prisma.hotelSettings.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      name: 'Grand Palace Hotel',
      phone: '+91-22-12345678',
      email: 'info@grandpalace.com',
      address: { street: '123 Marine Drive', city: 'Mumbai', state: 'Maharashtra', zip: '400001', country: 'India' },
      currency: 'INR',
      timezone: 'Asia/Kolkata',
      checkInTime: '14:00',
      checkOutTime: '11:00',
      taxConfig: { cgst: 6, sgst: 6 },
      policies: {
        maxStayNights: 30,
        cancellation: [
          { hoursBeforeCheckIn: 48, feePercentage: 0 },
          { hoursBeforeCheckIn: 24, feePercentage: 50 },
          { hoursBeforeCheckIn: 0, feePercentage: 100 },
        ],
        noShowFeePercentage: 100,
        earlyCheckInFee: 500,
        lateCheckOutFee: 1000,
      },
    },
  });

  // ============ ROOM TYPES ============
  const standard = await prisma.roomType.upsert({
    where: { name: 'Standard' },
    update: {},
    create: {
      name: 'Standard',
      description: 'Comfortable room with essential amenities for a pleasant stay',
      baseRate: 3500,
      capacityAdults: 2,
      capacityChildren: 1,
      amenities: ['WiFi', 'AC', 'TV', 'Mini Fridge', 'Tea/Coffee Maker'],
    },
  });

  const deluxe = await prisma.roomType.upsert({
    where: { name: 'Deluxe' },
    update: {},
    create: {
      name: 'Deluxe',
      description: 'Spacious room with premium furnishings and city view',
      baseRate: 5500,
      capacityAdults: 2,
      capacityChildren: 2,
      amenities: ['WiFi', 'AC', 'TV', 'Mini Bar', 'Balcony', 'Safe', 'Bathrobe', 'Room Service'],
    },
  });

  const suite = await prisma.roomType.upsert({
    where: { name: 'Suite' },
    update: {},
    create: {
      name: 'Suite',
      description: 'Luxury suite with separate living area and premium amenities',
      baseRate: 9000,
      capacityAdults: 3,
      capacityChildren: 2,
      amenities: ['WiFi', 'AC', 'TV', 'Mini Bar', 'Balcony', 'Safe', 'Jacuzzi', 'Lounge', 'Butler Service'],
    },
  });

  // ============ ROOMS ============
  const roomsData = [
    { roomNumber: '101', floor: 1, roomTypeId: standard.id, status: RoomStatus.AVAILABLE },
    { roomNumber: '102', floor: 1, roomTypeId: standard.id, status: RoomStatus.OCCUPIED },
    { roomNumber: '103', floor: 1, roomTypeId: standard.id, status: RoomStatus.DIRTY },
    { roomNumber: '104', floor: 1, roomTypeId: standard.id, status: RoomStatus.CLEANING },
    { roomNumber: '105', floor: 1, roomTypeId: standard.id, status: RoomStatus.AVAILABLE },
    { roomNumber: '201', floor: 2, roomTypeId: deluxe.id, status: RoomStatus.AVAILABLE },
    { roomNumber: '202', floor: 2, roomTypeId: deluxe.id, status: RoomStatus.RESERVED },
    { roomNumber: '203', floor: 2, roomTypeId: deluxe.id, status: RoomStatus.AVAILABLE },
    { roomNumber: '204', floor: 2, roomTypeId: deluxe.id, status: RoomStatus.OCCUPIED },
    { roomNumber: '301', floor: 3, roomTypeId: suite.id, status: RoomStatus.OCCUPIED },
    { roomNumber: '302', floor: 3, roomTypeId: suite.id, status: RoomStatus.OUT_OF_ORDER, statusReason: 'Plumbing repair' },
  ];

  for (const room of roomsData) {
    await prisma.room.upsert({
      where: { roomNumber: room.roomNumber },
      update: {},
      create: room,
    });
  }

  // ============ GUESTS ============
  const guest1 = await prisma.guest.create({
    data: {
      fullName: 'Rajesh Kumar',
      email: 'rajesh.kumar@email.com',
      phone: '+91-9876543210',
      idType: 'Aadhaar',
      nationality: 'Indian',
      tags: ['VIP'],
    },
  });

  const guest2 = await prisma.guest.create({
    data: {
      fullName: 'Priya Sharma',
      email: 'priya.sharma@email.com',
      phone: '+91-9988776655',
      idType: 'Passport',
      nationality: 'Indian',
    },
  });

  const guest3 = await prisma.guest.create({
    data: {
      fullName: 'Michael Brown',
      email: 'michael.brown@email.com',
      phone: '+1-555-0123456',
      idType: 'Passport',
      nationality: 'American',
      tags: ['Corporate'],
    },
  });

  const guest4 = await prisma.guest.create({
    data: {
      fullName: 'Anita Desai',
      phone: '+91-8877665544',
      nationality: 'Indian',
    },
  });

  // ============ BOOKINGS ============
  const rooms = await prisma.room.findMany();
  const room102 = rooms.find((r) => r.roomNumber === '102')!;
  const room202 = rooms.find((r) => r.roomNumber === '202')!;
  const room301 = rooms.find((r) => r.roomNumber === '301')!;
  const room204 = rooms.find((r) => r.roomNumber === '204')!;

  await prisma.booking.create({
    data: {
      bookingCode: 'BK-2026-001',
      guestId: guest1.id,
      status: BookingStatus.CHECKED_IN,
      source: BookingSource.WEBSITE,
      checkIn: new Date('2026-06-12'),
      checkOut: new Date('2026-06-14'),
      adults: 2,
      children: 0,
      createdBy: admin.id,
      bookingRooms: {
        create: {
          roomId: room102.id,
          checkIn: new Date('2026-06-12'),
          checkOut: new Date('2026-06-14'),
          nightlyRates: [{ date: '2026-06-12', rate: '3500' }, { date: '2026-06-13', rate: '3500' }],
        },
      },
      folio: {
        create: {
          items: {
            create: [
              { type: 'ROOM', description: 'Room 102 - Jun 12', quantity: 1, unitPrice: 3500, taxRate: 12, taxAmount: 420, total: 3920, date: new Date('2026-06-12') },
              { type: 'ROOM', description: 'Room 102 - Jun 13', quantity: 1, unitPrice: 3500, taxRate: 12, taxAmount: 420, total: 3920, date: new Date('2026-06-13') },
            ],
          },
          payments: {
            create: { kind: 'PAYMENT', method: 'CARD', amount: 7840, reference: 'TXN-001', receivedBy: admin.id },
          },
        },
      },
    },
  });

  await prisma.booking.create({
    data: {
      bookingCode: 'BK-2026-002',
      guestId: guest2.id,
      status: BookingStatus.CONFIRMED,
      source: BookingSource.PHONE,
      checkIn: new Date('2026-06-13'),
      checkOut: new Date('2026-06-15'),
      adults: 2,
      children: 1,
      createdBy: manager.id,
      bookingRooms: {
        create: {
          roomId: room202.id,
          checkIn: new Date('2026-06-13'),
          checkOut: new Date('2026-06-15'),
          nightlyRates: [{ date: '2026-06-13', rate: '5500' }, { date: '2026-06-14', rate: '5500' }],
        },
      },
      folio: {
        create: {
          items: {
            create: [
              { type: 'ROOM', description: 'Room 202 - Jun 13', quantity: 1, unitPrice: 5500, taxRate: 12, taxAmount: 660, total: 6160, date: new Date('2026-06-13') },
              { type: 'ROOM', description: 'Room 202 - Jun 14', quantity: 1, unitPrice: 5500, taxRate: 12, taxAmount: 660, total: 6160, date: new Date('2026-06-14') },
            ],
          },
          payments: {
            create: { kind: 'DEPOSIT', method: 'UPI', amount: 5500, reference: 'UPI-002', receivedBy: manager.id },
          },
        },
      },
    },
  });

  await prisma.booking.create({
    data: {
      bookingCode: 'BK-2026-003',
      guestId: guest3.id,
      status: BookingStatus.CHECKED_IN,
      source: BookingSource.OTA,
      checkIn: new Date('2026-06-11'),
      checkOut: new Date('2026-06-16'),
      adults: 2,
      children: 0,
      createdBy: admin.id,
      bookingRooms: {
        create: {
          roomId: room301.id,
          checkIn: new Date('2026-06-11'),
          checkOut: new Date('2026-06-16'),
          nightlyRates: [
            { date: '2026-06-11', rate: '9000' },
            { date: '2026-06-12', rate: '9000' },
            { date: '2026-06-13', rate: '9000' },
            { date: '2026-06-14', rate: '9000' },
            { date: '2026-06-15', rate: '9000' },
          ],
        },
      },
      folio: {
        create: {
          items: {
            create: [
              { type: 'ROOM', description: 'Room 301 - 5 nights', quantity: 5, unitPrice: 9000, taxRate: 12, taxAmount: 5400, total: 50400, date: new Date('2026-06-11') },
            ],
          },
          payments: {
            create: { kind: 'PAYMENT', method: 'CARD', amount: 50400, reference: 'TXN-003', receivedBy: admin.id },
          },
        },
      },
    },
  });

  await prisma.booking.create({
    data: {
      bookingCode: 'BK-2026-004',
      guestId: guest4.id,
      status: BookingStatus.CHECKED_IN,
      source: BookingSource.WALK_IN,
      checkIn: new Date('2026-06-12'),
      checkOut: new Date('2026-06-13'),
      adults: 1,
      children: 0,
      createdBy: admin.id,
      bookingRooms: {
        create: {
          roomId: room204.id,
          checkIn: new Date('2026-06-12'),
          checkOut: new Date('2026-06-13'),
          nightlyRates: [{ date: '2026-06-12', rate: '5500' }],
        },
      },
      folio: {
        create: {
          items: {
            create: [
              { type: 'ROOM', description: 'Room 204 - Jun 12', quantity: 1, unitPrice: 5500, taxRate: 12, taxAmount: 660, total: 6160, date: new Date('2026-06-12') },
            ],
          },
          payments: {
            create: { kind: 'PAYMENT', method: 'CASH', amount: 6160, receivedBy: admin.id },
          },
        },
      },
    },
  });

  console.log('✅ Seed complete!');
  console.log('   Users: admin@hotel.com / manager@hotel.com / reception@hotel.com / housekeeping@hotel.com / accounts@hotel.com');
  console.log('   Password for all: password123');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
