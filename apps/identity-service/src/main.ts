import { NestFactory } from '@nestjs/core';
import { IdentityServiceModule } from './identity-service.module';
import { MicroserviceOptions } from '@nestjs/microservices';
import { Transport } from '@nestjs/microservices';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(IdentityServiceModule, {
    transport: Transport.GRPC,
    options: {
      url: '0.0.0.0:3001',
      package: 'identity_service', // must match package name in .proto file
      protoPath: join(process.cwd(), 'libs/common/src/proto/identity-service.proto'),
    },
  });
  await app.listen();
}
void bootstrap();
