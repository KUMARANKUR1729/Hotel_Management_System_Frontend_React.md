import {
  Controller,
  Get,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard, Roles } from '../auth/roles.guard';
import { PrismaService } from '../prisma/prisma.service';

@ApiTags('Reports')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('reports')
export class ReportsController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('occupancy')
  @Roles('ADMIN', 'MANAGER')
  @ApiOperation({ summary: 'Get occupancy report' })
  async getOccupancyReport(@Query() query: { from?: string; to?: string }) {
    const { from, to } = query;
    const startDate = from ? new Date(from) : new Date(new Date().setDate(new Date().getDate() - 30));
    const endDate = to ? new Date(to) : new Date();

    const totalRooms = await this.prisma.room.count();
    const occupiedRooms = await this.prisma.room.count({ where: { status: 'OCCUPIED' } });

    const bookings = await this.prisma.booking.findMany({
      where: {
        checkInDate: { gte: startDate },
        checkOutDate: { lte: endDate },
        status: { in: ['CHECKED_IN', 'CHECKED_OUT'] },
      },
      select: { checkInDate: true, checkOutDate: true },
    });

    return {
      period: { from: startDate, to: endDate },
      currentOccupancy: {
        totalRooms,
        occupiedRooms,
        occupancyRate: totalRooms > 0 ? (occupiedRooms / totalRooms) * 100 : 0,
      },
      totalBookings: bookings.length,
    };
  }

  @Get('revenue')
  @Roles('ADMIN', 'MANAGER')
  @ApiOperation({ summary: 'Get revenue report' })
  async getRevenueReport(@Query() query: { from?: string; to?: string; groupBy?: string }) {
    const { from, to } = query;
    const startDate = from ? new Date(from) : new Date(new Date().setDate(new Date().getDate() - 30));
    const endDate = to ? new Date(to) : new Date();

    const payments = await this.prisma.payment.findMany({
      where: {
        createdAt: { gte: startDate, lte: endDate },
      },
      include: {
        folio: {
          include: { items: true },
        },
      },
    });

    const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);

    return {
      period: { from: startDate, to: endDate },
      totalRevenue,
      totalTransactions: payments.length,
      averageTransaction: payments.length > 0 ? totalRevenue / payments.length : 0,
    };
  }

  @Get('sources')
  @Roles('ADMIN', 'MANAGER')
  @ApiOperation({ summary: 'Get booking sources report' })
  async getSourcesReport(@Query() query: { from?: string; to?: string }) {
    const { from, to } = query;
    const startDate = from ? new Date(from) : new Date(new Date().setDate(new Date().getDate() - 30));
    const endDate = to ? new Date(to) : new Date();

    const bookings = await this.prisma.booking.groupBy({
      by: ['source'],
      where: {
        createdAt: { gte: startDate, lte: endDate },
      },
      _count: { id: true },
    });

    return {
      period: { from: startDate, to: endDate },
      sources: bookings.map((b) => ({
        source: b.source || 'DIRECT',
        count: b._count.id,
      })),
    };
  }
}
