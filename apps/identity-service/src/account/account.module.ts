import { Module } from '@nestjs/common';
import { AccountController } from './account.controller';
import { AccountService } from './account.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccountEntity } from './entity/account.entity';
import { Argon2Module, Argon2Service } from 'libs/common';

@Module({
  imports: [TypeOrmModule.forFeature([AccountEntity]), Argon2Module],
  controllers: [AccountController],
  providers: [AccountService, Argon2Service],
  exports: [AccountService],
})
export class AccountModule {}
