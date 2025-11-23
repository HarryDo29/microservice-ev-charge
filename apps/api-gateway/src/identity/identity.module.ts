import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { IdentityController } from './identity.controller';
import { IdentityService } from './identity.service';
import { GoogleController } from './google/google.controller';
import { OAuth2Strategy } from './google/strategy/oauth2.strategy';
import { PassportModule } from '@nestjs/passport';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'IDENTITY_PACKAGE', // name of the microservice
        transport: Transport.GRPC,
        options: {
          url: '0.0.0.0:3001', // url of the microservice
          package: 'identity_service', // package name of the microservice in the proto file (must match .proto file)
          protoPath: join(process.cwd(), 'libs/common/src/proto/identity-service.proto'), // path to the proto file
        },
      },
    ]),
    PassportModule.register({ defaultStrategy: 'google' }),
  ],
  controllers: [IdentityController, GoogleController],
  providers: [IdentityService, OAuth2Strategy], // Add OAuth2Strategy
  exports: [IdentityService],
})
export class IdentityModule {}
