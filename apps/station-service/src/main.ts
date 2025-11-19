import { NestFactory } from '@nestjs/core';
import { StationServiceModule } from './station-service.module';

async function bootstrap() {
  const app = await NestFactory.create(StationServiceModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
