import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { AccountEntity } from '../account/entity/account.entity';
import { AccountModule } from '../account/account.module';
import { RefreshTokenModule } from '../refresh-token/refresh-token.module';
import { Argon2Module } from 'libs/common';
import { JwtCommonModule } from 'libs/common';
import { RedisModule } from 'libs/common';
import { MailModule } from 'libs/common';

@Module({
  imports: [
    TypeOrmModule.forFeature([AccountEntity]), // AuthService injects Repository<AccountEntity>
    AccountModule,
    RefreshTokenModule,
    Argon2Module,
    JwtCommonModule,
    RedisModule,
    MailModule,
  ],
  controllers: [AuthController],
  providers: [AuthService],
  exports: [AuthService],
})
export class AuthModule {}
