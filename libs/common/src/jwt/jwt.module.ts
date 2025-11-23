import { Module } from '@nestjs/common';
import { JwtModule, JwtModuleOptions } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './strategy/jwt.strategy';
import { JwtRefreshStrategy } from './strategy/jwt-refresh.strategy';
import { StringValue } from 'ms';
import { JwtAuthGuard, JwtRefreshAuthGuard } from './guard/jwt-auth.guard';

@Module({
  imports: [
    ConfigModule,
    PassportModule,
    // configure JWT for default (for Access Token)
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService): JwtModuleOptions => ({
        secret: configService.get<string>('SECRET_KEY_ACCESS_TOKEN')!,
        signOptions: {
          expiresIn: configService.get<string>('EXPIRED_IN_ACCESS_TOKEN')! as StringValue,
        },
      }),
      inject: [ConfigService],
    }),
  ],
  providers: [JwtStrategy, JwtRefreshStrategy, JwtAuthGuard, JwtRefreshAuthGuard],
  exports: [
    JwtModule,
    PassportModule,
    JwtStrategy,
    JwtRefreshStrategy,
    JwtAuthGuard,
    JwtRefreshAuthGuard,
  ],
})
export class JwtCommonModule {}
