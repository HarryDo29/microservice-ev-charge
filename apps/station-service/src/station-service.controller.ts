import { Controller, Get } from '@nestjs/common';
import { StationServiceService } from './station-service.service';

@Controller()
export class StationServiceController {
  constructor(private readonly stationServiceService: StationServiceService) {}

  @Get()
  getHello(): string {
    return this.stationServiceService.getHello();
  }
}
