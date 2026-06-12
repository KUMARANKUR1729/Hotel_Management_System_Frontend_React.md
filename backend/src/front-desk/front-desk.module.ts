import { Module } from '@nestjs/common';
import { FrontDeskController } from './front-desk.controller';

@Module({
  controllers: [FrontDeskController],
})
export class FrontDeskModule {}
