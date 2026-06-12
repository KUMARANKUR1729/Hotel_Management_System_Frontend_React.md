import { Module } from '@nestjs/common';
import { ThrottlerModule } from '@nestjs/throttler';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { RoomsModule } from './rooms/rooms.module';
import { GuestsModule } from './guests/guests.module';
import { BookingsModule } from './bookings/bookings.module';
import { FrontDeskModule } from './front-desk/front-desk.module';
import { HousekeepingModule } from './housekeeping/housekeeping.module';
import { BillingModule } from './billing/billing.module';
import { SettingsModule } from './settings/settings.module';
import { ReportsModule } from './reports/reports.module';
import { HealthModule } from './health/health.module';

@Module({
  imports: [
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 100 }]),
    PrismaModule,
    AuthModule,
    UsersModule,
    RoomsModule,
    GuestsModule,
    BookingsModule,
    FrontDeskModule,
    HousekeepingModule,
    BillingModule,
    SettingsModule,
    ReportsModule,
    HealthModule,
  ],
})
export class AppModule {}
