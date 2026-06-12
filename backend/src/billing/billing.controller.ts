import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { PrismaService } from '../prisma/prisma.service';

@ApiTags('Billing')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller()
export class BillingController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('folios/:bookingId')
  @ApiOperation({ summary: 'Get folio for a booking' })
  async getFolio(@Param('bookingId') bookingId: string) {
    return this.prisma.folio.findFirst({
      where: { bookingId },
      include: {
        items: true,
        payments: true,
        booking: { include: { guest: true, room: true } },
      },
    });
  }

  @Post('folios/:id/items')
  @ApiOperation({ summary: 'Add an item/charge to a folio' })
  async addItem(
    @Param('id') id: string,
    @Body()
    body: {
      description: string;
      amount: number;
      category: string;
      quantity?: number;
    },
  ) {
    return this.prisma.folioItem.create({
      data: {
        folioId: id,
        description: body.description,
        amount: body.amount,
        category: body.category,
        quantity: body.quantity || 1,
      },
    });
  }

  @Post('folios/:id/payments')
  @ApiOperation({ summary: 'Record a payment against a folio' })
  async addPayment(
    @Param('id') id: string,
    @Body()
    body: {
      amount: number;
      method: string;
      reference?: string;
    },
  ) {
    return this.prisma.payment.create({
      data: {
        folioId: id,
        amount: body.amount,
        method: body.method,
        reference: body.reference,
      },
    });
  }

  @Post('folios/:id/invoice')
  @ApiOperation({ summary: 'Generate invoice for a folio' })
  async generateInvoice(@Param('id') id: string) {
    const folio = await this.prisma.folio.findUnique({
      where: { id },
      include: {
        items: true,
        payments: true,
        booking: { include: { guest: true, room: true } },
      },
    });

    const totalCharges = folio?.items.reduce((sum, item) => sum + item.amount * item.quantity, 0) || 0;
    const totalPayments = folio?.payments.reduce((sum, p) => sum + p.amount, 0) || 0;

    return {
      folio,
      summary: {
        totalCharges,
        totalPayments,
        balance: totalCharges - totalPayments,
      },
      generatedAt: new Date().toISOString(),
    };
  }
}
