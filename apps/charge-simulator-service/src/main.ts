import { NestFactory } from '@nestjs/core';
import { ChargeSimulatorServiceModule } from './charge-simulator-service.module';

async function bootstrap() {
  const app = await NestFactory.create(ChargeSimulatorServiceModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
