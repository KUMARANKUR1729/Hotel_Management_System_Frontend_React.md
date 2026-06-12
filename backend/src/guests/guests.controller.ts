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

@ApiTags('Guests')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('guests')
export class GuestsController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  @ApiOperation({ summary: 'Get all guests with optional search' })
  async findAll(@Query() query: { page?: number; limit?: number; search?: string }) {
    const { page = 1, limit = 20, search } = query;
    const where = search
      ? {
          OR: [
            { firstName: { contains: search, mode: 'insensitive' as const } },
            { lastName: { contains: search, mode: 'insensitive' as const } },
            { email: { contains: search, mode: 'insensitive' as const } },
          ],
        }
      : {};

    const [data, total] = await Promise.all([
      this.prisma.guest.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.guest.count({ where }),
    ]);
    return { data, total, page, limit };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get guest by ID' })
  async findOne(@Param('id') id: string) {
    return this.prisma.guest.findUnique({ where: { id } });
  }

  @Post()
  @ApiOperation({ summary: 'Create a new guest profile' })
  async create(
    @Body()
    body: {
      firstName: string;
      lastName: string;
      email?: string;
      phone?: string;
      idType?: string;
      idNumber?: string;
      address?: string;
      nationality?: string;
    },
  ) {
    return this.prisma.guest.create({ data: body });
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update guest profile' })
  async update(
    @Param('id') id: string,
    @Body() body: Record<string, unknown>,
  ) {
    return this.prisma.guest.update({ where: { id }, data: body });
  }

  @Get(':id/history')
  @ApiOperation({ summary: 'Get guest booking history' })
  async getHistory(@Param('id') id: string) {
    return this.prisma.booking.findMany({
      where: { guestId: id },
      include: { room: true },
      orderBy: { createdAt: 'desc' },
    });
  }
}
