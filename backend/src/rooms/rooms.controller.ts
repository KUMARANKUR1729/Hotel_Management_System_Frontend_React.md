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

@ApiTags('Rooms')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller()
export class RoomsController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('rooms')
  @ApiOperation({ summary: 'Get all rooms with optional filters' })
  async findAll(
    @Query() query: { page?: number; limit?: number; status?: string; floor?: number; typeId?: string },
  ) {
    const { page = 1, limit = 20, status, floor, typeId } = query;
    const where: Record<string, unknown> = {};
    if (status) where.status = status;
    if (floor) where.floor = Number(floor);
    if (typeId) where.roomTypeId = typeId;

    const [data, total] = await Promise.all([
      this.prisma.room.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        include: { roomType: true },
      }),
      this.prisma.room.count({ where }),
    ]);
    return { data, total, page, limit };
  }

  @Get('rooms/:id')
  @ApiOperation({ summary: 'Get room by ID' })
  async findOne(@Param('id') id: string) {
    return this.prisma.room.findUnique({
      where: { id },
      include: { roomType: true },
    });
  }

  @Post('rooms')
  @ApiOperation({ summary: 'Create a new room' })
  async create(
    @Body() body: { number: string; floor: number; roomTypeId: string; status?: string },
  ) {
    return this.prisma.room.create({
      data: body,
      include: { roomType: true },
    });
  }

  @Patch('rooms/:id')
  @ApiOperation({ summary: 'Update room details' })
  async update(
    @Param('id') id: string,
    @Body() body: { number?: string; floor?: number; roomTypeId?: string },
  ) {
    return this.prisma.room.update({
      where: { id },
      data: body,
      include: { roomType: true },
    });
  }

  @Patch('rooms/:id/status')
  @ApiOperation({ summary: 'Update room status' })
  async updateStatus(
    @Param('id') id: string,
    @Body() body: { status: string },
  ) {
    return this.prisma.room.update({
      where: { id },
      data: { status: body.status },
    });
  }

  @Get('room-types')
  @ApiOperation({ summary: 'Get all room types' })
  async findAllTypes() {
    return this.prisma.roomType.findMany();
  }

  @Post('room-types')
  @ApiOperation({ summary: 'Create a new room type' })
  async createType(
    @Body() body: { name: string; description?: string; baseRate: number; maxOccupancy: number },
  ) {
    return this.prisma.roomType.create({ data: body });
  }
}
