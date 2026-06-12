import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { PrismaService } from '../prisma/prisma.service';

@ApiTags('Bookings')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('bookings')
export class BookingsController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  @ApiOperation({ summary: 'Get all bookings with filters' })
  async findAll(
    @Query()
    query: {
      page?: number;
      limit?: number;
      status?: string;
      from?: string;
      to?: string;
      guestId?: string;
    },
  ) {
    const { page = 1, limit = 20, status, from, to, guestId } = query;
    const where: Record<string, unknown> = {};
    if (status) where.status = status;
    if (guestId) where.guestId = guestId;
    if (from || to) {
      where.checkInDate = {};
      if (from) (where.checkInDate as Record<string, unknown>).gte = new Date(from);
      if (to) (where.checkInDate as Record<string, unknown>).lte = new Date(to);
    }

    const [data, total] = await Promise.all([
      this.prisma.booking.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        include: { guest: true, room: true },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.booking.count({ where }),
    ]);
    return { data, total, page, limit };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get booking by ID' })
  async findOne(@Param('id') id: string) {
    return this.prisma.booking.findUnique({
      where: { id },
      include: { guest: true, room: true },
    });
  }

  @Post()
  @ApiOperation({ summary: 'Create a new booking' })
  async create(
    @Body()
    body: {
      guestId: string;
      roomId: string;
      checkInDate: string;
      checkOutDate: string;
      adults: number;
      children?: number;
      source?: string;
      notes?: string;
    },
  ) {
    return this.prisma.booking.create({
      data: {
        ...body,
        checkInDate: new Date(body.checkInDate),
        checkOutDate: new Date(body.checkOutDate),
        status: 'CONFIRMED',
      },
      include: { guest: true, room: true },
    });
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update booking details' })
  async update(@Param('id') id: string, @Body() body: Record<string, unknown>) {
    return this.prisma.booking.update({
      where: { id },
      data: body,
      include: { guest: true, room: true },
    });
  }

  @Post(':id/cancel')
  @ApiOperation({ summary: 'Cancel a booking' })
  async cancel(@Param('id') id: string, @Body() body: { reason?: string }) {
    return this.prisma.booking.update({
      where: { id },
      data: { status: 'CANCELLED', notes: body.reason },
    });
  }

  @Post(':id/no-show')
  @ApiOperation({ summary: 'Mark booking as no-show' })
  async noShow(@Param('id') id: string) {
    return this.prisma.booking.update({
      where: { id },
      data: { status: 'NO_SHOW' },
    });
  }
}
