import { Controller } from '@nestjs/common';
import { GrpcMethod, Payload } from '@nestjs/microservices';
import { AccountService } from './account.service';
import { UpdateAccountDto } from 'libs/common/src/dto/account/updateAccount.dto';
import { UserResponseDto } from 'libs/common/src/dto/account/userResponse.dto';

@Controller()
export class AccountController {
  constructor(private readonly accountService: AccountService) {}

  @GrpcMethod('IdentityService', 'UpdateAccount')
  async updateAccount(
    @Payload() payload: { account_id: string; updateAccountDto: UpdateAccountDto },
  ): Promise<UserResponseDto> {
    return this.accountService.updateAccount(payload.account_id, payload.updateAccountDto);
  }

  @GrpcMethod('IdentityService', 'FindAccountById')
  async findAccountById(@Payload() payload: { id: string }): Promise<UserResponseDto | null> {
    return this.accountService.findAccountById(payload.id);
  }

  @GrpcMethod('IdentityService', 'FindAccountByEmail')
  async findAccountByEmail(@Payload() payload: { email: string }): Promise<UserResponseDto | null> {
    return this.accountService.findAccountByEmail(payload.email);
  }
}
