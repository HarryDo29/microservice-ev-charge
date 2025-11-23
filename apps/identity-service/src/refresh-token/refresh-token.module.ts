import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RefreshTokenEntity } from './entity/refreshToken.entity';
import { RedisModule, JwtCommonModule } from 'libs/common';
import { AccountModule } from '../account/account.module';
import { RefreshTokenService } from './refresh-token.service';
import { RefreshTokenController } from './refresh-token.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([RefreshTokenEntity]),
    RedisModule,
    AccountModule, // AccountService available from here
    JwtCommonModule,
  ],
  controllers: [RefreshTokenController],
  providers: [RefreshTokenService], // Don't redeclare AccountService
  exports: [RefreshTokenService],
})
export class RefreshTokenModule {}
