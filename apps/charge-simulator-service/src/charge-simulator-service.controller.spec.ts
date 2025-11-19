import { Test, TestingModule } from '@nestjs/testing';
import { ChargeSimulatorServiceController } from './charge-simulator-service.controller';
import { ChargeSimulatorServiceService } from './charge-simulator-service.service';

describe('ChargeSimulatorServiceController', () => {
  let chargeSimulatorServiceController: ChargeSimulatorServiceController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [ChargeSimulatorServiceController],
      providers: [ChargeSimulatorServiceService],
    }).compile();

    chargeSimulatorServiceController = app.get<ChargeSimulatorServiceController>(
      ChargeSimulatorServiceController,
    );
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(chargeSimulatorServiceController.getHello()).toBe('Hello World!');
    });
  });
});
