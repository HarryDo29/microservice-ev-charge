import { Module } from '@nestjs/common';
import { StationServiceController } from './station-service.controller';
import { StationServiceService } from './station-service.service';

@Module({
  imports: [],
  controllers: [StationServiceController],
  providers: [StationServiceService],
})
export class StationServiceModule {}
