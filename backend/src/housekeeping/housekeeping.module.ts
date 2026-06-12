import { Module } from '@nestjs/common';
import { HousekeepingController } from './housekeeping.controller';

@Module({
  controllers: [HousekeepingController],
})
export class HousekeepingModule {}
