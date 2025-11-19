import { Module } from '@nestjs/common';
import { ChargeSimulatorServiceController } from './charge-simulator-service.controller';
import { ChargeSimulatorServiceService } from './charge-simulator-service.service';

@Module({
  imports: [],
  controllers: [ChargeSimulatorServiceController],
  providers: [ChargeSimulatorServiceService],
})
export class ChargeSimulatorServiceModule {}
