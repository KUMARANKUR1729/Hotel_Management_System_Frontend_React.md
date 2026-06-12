import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { PrismaService } from '../prisma/prisma.service';

@ApiTags('Front Desk')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller()
export class FrontDeskController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('front-desk/arrivals')
  @ApiOperation({ summary: 'Get expected arrivals for a date' })
  async getArrivals(@Query('date') date?: string) {
    const targetDate = date ? new Date(date) : new Date();
    const startOfDay = new Date(targetDate.setHours(0, 0, 0, 0));
    const endOfDay = new Date(targetDate.setHours(23, 59, 59, 999));

    return this.prisma.booking.findMany({
      where: {
        checkInDate: { gte: startOfDay, lte: endOfDay },
        status: { in: ['CONFIRMED', 'GUARANTEED'] },
      },
      include: { guest: true, room: true },
      orderBy: { checkInDate: 'asc' },
    });
  }

  @Get('front-desk/departures')
  @ApiOperation({ summary: 'Get expected departures for a date' })
  async getDepartures(@Query('date') date?: string) {
    const targetDate = date ? new Date(date) : new Date();
    const startOfDay = new Date(targetDate.setHours(0, 0, 0, 0));
    const endOfDay = new Date(targetDate.setHours(23, 59, 59, 999));

    return this.prisma.booking.findMany({
      where: {
        checkOutDate: { gte: startOfDay, lte: endOfDay },
        status: 'CHECKED_IN',
      },
      include: { guest: true, room: true },
      orderBy: { checkOutDate: 'asc' },
    });
  }

  @Post('bookings/:id/check-in')
  @ApiOperation({ summary: 'Check in a guest' })
  async checkIn(@Param('id') id: string, @Body() body: { roomId?: string }) {
    const updateData: Record<string, unknown> = {
      status: 'CHECKED_IN',
      actualCheckIn: new Date(),
    };
    if (body.roomId) updateData.roomId = body.roomId;

    const booking = await this.prisma.booking.update({
      where: { id },
      data: updateData,
      include: { guest: true, room: true },
    });

    // Update room status to OCCUPIED
    await this.prisma.room.update({
      where: { id: booking.roomId },
      data: { status: 'OCCUPIED' },
    });

    return booking;
  }

  @Post('bookings/:id/check-out')
  @ApiOperation({ summary: 'Check out a guest' })
  async checkOut(@Param('id') id: string) {
    const booking = await this.prisma.booking.update({
      where: { id },
      data: {
        status: 'CHECKED_OUT',
        actualCheckOut: new Date(),
      },
      include: { guest: true, room: true },
    });

    // Update room status to DIRTY for housekeeping
    await this.prisma.room.update({
      where: { id: booking.roomId },
      data: { status: 'DIRTY' },
    });

    return booking;
  }
}
