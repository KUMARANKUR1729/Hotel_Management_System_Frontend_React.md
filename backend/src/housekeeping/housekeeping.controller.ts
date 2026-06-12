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

@ApiTags('Housekeeping')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller()
export class HousekeepingController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('housekeeping/board')
  @ApiOperation({ summary: 'Get housekeeping task board' })
  async getBoard(@Query() query: { floor?: number; status?: string; date?: string }) {
    const { floor, status, date } = query;
    const where: Record<string, unknown> = {};
    if (floor) where.floor = Number(floor);
    if (status) where.status = status;
    if (date) {
      const targetDate = new Date(date);
      where.scheduledDate = {
        gte: new Date(targetDate.setHours(0, 0, 0, 0)),
        lte: new Date(targetDate.setHours(23, 59, 59, 999)),
      };
    }

    return this.prisma.housekeepingTask.findMany({
      where,
      include: { room: true, assignedTo: true },
      orderBy: [{ priority: 'desc' }, { scheduledDate: 'asc' }],
    });
  }

  @Patch('housekeeping/tasks/:id/status')
  @ApiOperation({ summary: 'Update housekeeping task status' })
  async updateTaskStatus(
    @Param('id') id: string,
    @Body() body: { status: string; notes?: string },
  ) {
    const task = await this.prisma.housekeepingTask.update({
      where: { id },
      data: { status: body.status, notes: body.notes },
      include: { room: true },
    });

    // If task is completed, update room status to CLEAN
    if (body.status === 'COMPLETED' && task.room) {
      await this.prisma.room.update({
        where: { id: task.room.id },
        data: { status: 'CLEAN' },
      });
    }

    return task;
  }

  @Post('maintenance')
  @ApiOperation({ summary: 'Create a maintenance request' })
  async createMaintenance(
    @Body()
    body: {
      roomId: string;
      type: string;
      description: string;
      priority?: string;
    },
  ) {
    return this.prisma.maintenanceRequest.create({
      data: {
        ...body,
        status: 'OPEN',
      },
      include: { room: true },
    });
  }

  @Get('maintenance')
  @ApiOperation({ summary: 'Get all maintenance requests' })
  async getMaintenance(@Query() query: { status?: string; roomId?: string }) {
    const { status, roomId } = query;
    const where: Record<string, unknown> = {};
    if (status) where.status = status;
    if (roomId) where.roomId = roomId;

    return this.prisma.maintenanceRequest.findMany({
      where,
      include: { room: true },
      orderBy: { createdAt: 'desc' },
    });
  }
}
