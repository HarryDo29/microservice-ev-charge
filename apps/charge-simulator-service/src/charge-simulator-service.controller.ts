import { Controller, Get } from '@nestjs/common';
import { ChargeSimulatorServiceService } from './charge-simulator-service.service';

@Controller()
export class ChargeSimulatorServiceController {
  constructor(private readonly chargeSimulatorServiceService: ChargeSimulatorServiceService) {}

  @Get()
  getHello(): string {
    return this.chargeSimulatorServiceService.getHello();
  }
}
