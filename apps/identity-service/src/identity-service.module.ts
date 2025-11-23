import { Module } from '@nestjs/common';
import { IdentityServiceController } from './identity-service.controller';
import { IdentityServiceService } from './identity-service.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { RedisModule, RedisModuleOptions } from 'libs/common';
import { DatabaseModule } from 'libs/common';
import { AccountModule } from './account/account.module';
import { AuthModule } from './auth/auth.module';
import { RefreshTokenModule } from './refresh-token/refresh-token.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env', // load environment variables from .env file
    }),
    // connect to Redis server
    RedisModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService): RedisModuleOptions => {
        console.log('Loading Redis configuration...');
        const host = configService.get<string>('REDIS_HOST')!;
        const port = parseInt(configService.get<string>('REDIS_PORT')!, 10);
        return { host, port } as RedisModuleOptions;
      },
    }),
    // connect to PostgreSQL server
    DatabaseModule,
    // Feature modules
    AccountModule,
    AuthModule,
    RefreshTokenModule,
  ],
  controllers: [IdentityServiceController],
  providers: [IdentityServiceService],
})
export class IdentityServiceModule {}
